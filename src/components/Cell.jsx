export default function Cell({ value, onClick, isWinning }) {
  return (
    <div
      className={
        "cell " +
        (value || "") +
        (isWinning ? " win" : "")
      }
      onClick={onClick}
    >
      {value}
    </div>
  );
}
