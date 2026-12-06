#!/usr/bin/env python3
"""Pick and verify the chess puzzles of Mind Games (Lichess puzzle database, CC0).

  venv/bin/python tools/chesspuzzles.py --pick lichess_db_puzzle.csv   # writes web/js/games/chess-data.js
  venv/bin/python tools/chesspuzzles.py                                # re-verifies that file

Source: https://database.lichess.org/#puzzles (the CSV; the first 600,000 rows are plenty).
The first move of a Lichess line is the opponent's; the player answers with every second move.
Lines with castling, en passant or promotion are left out, so the app needs no move generator.

What is verified, with python-chess:
  mates      the line ends in mate and exhaustive search finds no other first move that forces it
  tactics    the named motif is on the board, and a material search (full width + captures) finds that
             the first move wins at least two points and that no other first move does as well
  endgame    king and pawn against king is solved completely: each of the player's moves is the only one
             that wins (with the pawn) or holds the draw (against it)
"""
import csv, json, pathlib, sys
import chess

OUT = pathlib.Path(__file__).resolve().parent.parent / 'web/js/games/chess-data.js'
VAL = {chess.PAWN: 1, chess.KNIGHT: 3, chess.BISHOP: 3, chess.ROOK: 5, chess.QUEEN: 9, chess.KING: 0}
SLIDERS = (chess.BISHOP, chess.ROOK, chess.QUEEN)

# kind, title (as in content/games.txt), goal shown to the player, Lichess themes, target rating
SPECS = [
    ('backrank', 'Mate in one: back-rank', 'Mate in one.', 'mateIn1 backRankMate', 600),
    ('smothered', 'Mate in two: smothered hint', 'Mate in two.', 'mateIn2 smotheredMate', 900),
    ('fork', 'Fork the king and queen', 'Fork king and queen.', 'fork', 1050),
    ('pin', 'Pin and win the piece', 'Use a pin to win material.', 'pin', 1150),
    ('skewer', 'Skewer the rook', 'Skewer and win the rook.', 'skewer', 1250),
    ('discovered', 'Discovered attack', 'Uncover an attack.', 'discoveredAttack', 1350),
    ('deflect', 'Deflect the defender', 'Lure a defender away.', 'deflection', 1500),
    ('queensac', 'Mate in two: queen sacrifice', 'Mate in two.', 'mateIn2 sacrifice', 1600),
    ('guard', 'Remove the guard', 'Take out the defender.', 'capturingDefender', 1700),
    ('opposition', 'Endgame: opposition', 'Only one move wins.', 'pawnEndgame', 1800),
]


def material(b):
    """balance for the side to move"""
    return sum(VAL[p.piece_type] * (1 if p.color == b.turn else -1) for p in b.piece_map().values())


def search(b, depth, alpha, beta):
    if b.is_checkmate():
        return -1000 - depth
    if depth <= 0:
        if not b.is_check() or depth < -4:
            stand = material(b)
            if stand >= beta:
                return stand
            alpha = max(alpha, stand)
            moves = [m for m in b.legal_moves if b.is_capture(m) or m.promotion]
            best = stand
        else:
            moves, best = list(b.legal_moves), -2000
    else:
        moves, best = list(b.legal_moves), -2000
        if not moves:
            return 0
    moves.sort(key=lambda m: -(10 * VAL.get(b.piece_type_at(m.to_square), 0) - VAL[b.piece_type_at(m.from_square)])
               if b.piece_at(m.to_square) else 0)
    for m in moves:
        b.push(m)
        score = -search(b, depth - 1, -beta, -alpha)
        b.pop()
        best = max(best, score)
        alpha = max(alpha, score)
        if alpha >= beta:
            break
    return best


def only_winner(b, key):
    """gain of the key move in points; None if another move does as well"""
    base = material(b)

    def value(m, floor, ceil):
        b.push(m)
        v = -search(b, 2, -ceil, -floor)
        b.pop()
        return v
    got = value(key, -2000, 2000)
    for m in b.legal_moves:
        if m != key and value(m, got - 1, got) >= got:
            return None
    return got - base


def forces_mate(b, n):
    """first moves that force mate within n moves"""
    out = []
    for m in list(b.legal_moves):
        b.push(m)
        if b.is_checkmate():
            out.append(m)
        elif n > 1 and not b.is_game_over():
            ok = True
            for r in list(b.legal_moves):
                b.push(r)
                ok = bool(forces_mate(b, n - 1))
                b.pop()
                if not ok:
                    break
            if ok:
                out.append(m)
        b.pop()
    return out


def kpk_best(start):
    """the moves that win (pawn side) or avoid losing (lone king), from a complete solution of K+P v K"""
    pawn = next(iter(start.pawns and chess.SquareSet(start.pawns)))
    side, f = start.color_at(pawn), chess.square_file(pawn)
    graph, win = {}, set()
    key = lambda b: b.board_fen() + (' w' if b.turn else ' b')

    def expand(b):
        kids = []
        for m in b.legal_moves:
            c = b.copy(stack=False)
            c.push(m)
            if m.promotion:
                safe = not c.is_stalemate() and not any(r.to_square == m.to_square for r in c.legal_moves)
                if m.promotion in (chess.QUEEN, chess.ROOK) and safe:
                    kids.append('WIN')
                else:
                    kids.append('DRAW')
            elif not c.pawns:
                kids.append('DRAW')
            else:
                kids.append(key(c))
        return kids
    ps = [chess.square(f, r) for r in range(1, 7)]
    for p in ps:
        for wk in chess.SQUARES:
            for bk in chess.SQUARES:
                if len({p, wk, bk}) < 3:
                    continue
                for turn in (True, False):
                    b = chess.Board(None)
                    b.set_piece_at(p, chess.Piece(chess.PAWN, side))
                    b.set_piece_at(wk, chess.Piece(chess.KING, chess.WHITE))
                    b.set_piece_at(bk, chess.Piece(chess.KING, chess.BLACK))
                    b.turn = turn
                    if b.is_valid():
                        graph[key(b)] = (turn == side, expand(b))
                        if turn != side and b.is_checkmate():
                            win.add(key(b))
    win.add('WIN')
    changed = True
    while changed:
        changed = False
        for k, (mine, kids) in graph.items():
            if k not in win and kids and (any if mine else all)(c in win for c in kids):
                win.add(k)
                changed = True
    out = []
    for m in start.legal_moves:
        c = start.copy(stack=False)
        c.push(m)
        if (key(c) in win) == (start.turn == side):
            out.append(m)
    return out


def replay(fen, moves):
    """boards before each move, or None if a move is illegal or needs special handling"""
    b, boards = chess.Board(fen), []
    for u in moves:
        m = chess.Move.from_uci(u)
        if m not in b.legal_moves or m.promotion or b.is_castling(m) or b.is_en_passant(m):
            return None
        boards.append(b.copy(stack=False))
        b.push(m)
    boards.append(b)
    return boards


def verify(kind, fen, moves):
    """a short note on what was proved, or None"""
    if len(moves) % 2 or len(moves) > (8 if kind == 'opposition' else 6):
        return None
    B = replay(fen, moves)
    if not B:
        return None
    M = [chess.Move.from_uci(u) for u in moves]
    start, key, after, end = B[1], M[1], B[2], B[-1]
    me = start.turn
    piece = start.piece_type_at(key.from_square)
    taken = [B[i].piece_type_at(M[i].to_square) for i in range(1, len(M), 2)]

    if kind in ('backrank', 'smothered', 'queensac'):
        n = len(M) // 2
        if n != (1 if kind == 'backrank' else 2) or not end.is_checkmate():
            return None
        king = end.king(not me)
        mater = M[-1].to_square
        if kind == 'backrank':
            home = 7 if me else 0
            if chess.square_rank(king) != home or chess.square_rank(mater) != home:
                return None
        if kind == 'smothered':
            if end.piece_type_at(mater) != chess.KNIGHT:
                return None
            if any(end.color_at(s) != (not me) for s in chess.SquareSet(chess.BB_KING_ATTACKS[king])):
                return None
        if kind == 'queensac' and not (piece == chess.QUEEN and M[2].to_square == key.to_square):
            return None
        firsts = forces_mate(start.copy(), n)
        if firsts != [key] and not (n == 1 and key in firsts):
            return None
        return f'forced mate in {n}'

    if kind == 'opposition':
        if len(start.piece_map()) != 3 or chess.popcount(start.pawns) != 1 or piece != chess.KING:
            return None
        pawn = chess.msb(start.pawns)
        # opposition: after one of the player's moves the kings face each other two squares apart
        def opposed(b):
            a, c = b.king(me), b.king(not me)
            df = abs(chess.square_file(a) - chess.square_file(c))
            dr = abs(chess.square_rank(a) - chess.square_rank(c))
            return {df, dr} == {0, 2}
        if not any(opposed(B[i + 1]) for i in range(1, len(M), 2)):
            return None
        for i in range(1, len(M), 2):
            if kpk_best(B[i]) != [M[i]]:
                return None
        role = 'winning' if start.color_at(pawn) == me else 'drawing'
        return f'every answer is the only {role} move (K+P v K solved completely)'

    if len(M) < 4:
        return None
    if kind == 'fork':
        hit = after.attacks(key.to_square)
        if not (after.king(not me) in hit and any(s in hit for s in after.pieces(chess.QUEEN, not me))):
            return None
        if taken[1] != chess.QUEEN or M[3].from_square != key.to_square:
            return None
    if kind == 'pin':
        pinned = lambda b, s: b.color_at(s) == (not me) and b.is_pinned(not me, s)
        if not any(pinned(after, s) and any(M[i].to_square == s for i in range(3, len(M), 2)) for s in chess.SQUARES):
            return None
    if kind == 'skewer':
        if after.piece_type_at(key.to_square) not in SLIDERS or taken[1] != chess.ROOK or M[3].from_square != key.to_square:
            return None
        if M[2].from_square not in chess.SquareSet(chess.between(key.to_square, M[3].to_square)):
            return None
    if kind == 'discovered':
        def uncovered():
            for s, p in after.piece_map().items():
                if p.color != me or s == key.to_square or p.piece_type not in SLIDERS:
                    continue
                for t in after.attacks(s):
                    q = after.piece_at(t)
                    if (q and q.color != me and t not in start.attacks(s)
                            and key.from_square in chess.SquareSet(chess.between(s, t))
                            and (q.piece_type == chess.KING or VAL[q.piece_type] > VAL[p.piece_type])):
                        return True
            return False
        if not uncovered():
            return None
    if kind == 'guard' and not taken[0]:
        return None
    gain = only_winner(start.copy(), key)
    if gain is None or gain < 2:
        return None
    return 'wins ' + ('by mate' if gain > 500 else f'{gain} points') + ', no other move does as well'


def entry(spec, row, note):
    kind, title, goal = spec[:3]
    moves = row['Moves'].split()
    B = replay(row['FEN'], moves)
    if kind == 'opposition':
        goal = 'Only one move ' + ('wins.' if 'winning' in note else 'draws.')
    legal, san = [], []
    for i in range(1, len(moves), 2):
        legal.append(' '.join(m.uci()[:4] for m in B[i].legal_moves))
    for i, u in enumerate(moves):
        san.append(B[i].san(chess.Move.from_uci(u)))
    mates = []
    if B[-1].is_checkmate():
        mates = [m.uci() for m in forces_mate(B[-2].copy(), 1)]
    return {'kind': kind, 'title': title, 'goal': goal, 'lichess': row['PuzzleId'], 'rating': int(row['Rating']),
            'fen': row['FEN'], 'moves': moves, 'san': san, 'legal': legal, 'mates': mates, 'proof': note}


def pick(path):
    rows = list(csv.DictReader(open(path, newline='')))
    out, used, floor = [], set(), 0
    for spec in SPECS:
        kind, themes, target = spec[0], set(spec[3].split()), spec[4]
        endgame = kind == 'opposition'
        cands = []
        for r in rows:
            if not themes <= set(r['Themes'].split()) or r['PuzzleId'] in used:
                continue
            if int(r['Popularity']) < (70 if endgame else 90) or int(r['NbPlays']) < (50 if endgame else 1000):
                continue
            pieces = sum(c.isalpha() for c in r['FEN'].split()[0])
            if (endgame and pieces != 3) or int(r['Rating']) <= floor:
                continue
            cands.append(r)
        cands.sort(key=lambda r: (abs(int(r['Rating']) - target), r['PuzzleId']))
        for r in cands[:1500]:
            note = verify(kind, r['FEN'], r['Moves'].split())
            if note:
                out.append(entry(spec, r, note))
                used.add(r['PuzzleId'])
                floor = int(r['Rating'])
                print(kind, r['PuzzleId'], r['Rating'], out[-1]['san'], note, flush=True)
                break
        else:
            print('NOT FOUND', kind, len(cands), flush=True)
    OUT.write_text('/* Generated by tools/chesspuzzles.py from the Lichess puzzle database (CC0). Do not edit by hand. */\n'
                   'const CHESS_PUZZLES=[\n' + ',\n'.join(json.dumps(e, separators=(',', ':')) for e in out) + '];\n')
    return len(out)


def check():
    text = OUT.read_text()
    data = json.loads(text[text.index('['):text.rindex(']') + 1])
    bad = 0
    for i, (spec, p) in enumerate(zip(SPECS, data), 1):
        note = verify(spec[0], p['fen'], p['moves'])
        row = {'PuzzleId': p['lichess'], 'Rating': p['rating'], 'FEN': p['fen'], 'Moves': ' '.join(p['moves'])}
        ok = note is not None and entry(spec, row, note) == p
        bad += not ok
        print('ok  ' if ok else 'FAIL', f'chess-{i}', p['lichess'], p['rating'], note)
    rising = [p['rating'] for p in data] == sorted(p['rating'] for p in data)
    if len(data) != len(SPECS) or not rising:
        bad += 1
        print('FAIL count or difficulty order')
    return bad


if __name__ == '__main__':
    if sys.argv[1:2] == ['--pick']:
        pick(sys.argv[2])
    sys.exit(1 if check() else 0)
