# Tic-Tac-Toe

A tic-tac-toe game in React, played against a bot.

## Features

- The bot uses the **minimax algorithm**: it looks at every possible game and picks the best move
- The winning line is highlighted
- Restart button

The interface is in French.

## Code

| File | Role |
| --- | --- |
| `src/hooks/useBot.js` | The bot and the minimax algorithm |
| `src/utils/checkWinner.js` | Finds the winner and the winning line |
| `src/components` | The board and its cells |

## Run it

```bash
npm install
npm run dev
```

Built with React and Vite.
