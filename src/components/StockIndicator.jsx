export default function StockIndicator({ stock }) {
  const isLow = /only|low/i.test(stock)

  return (
    <div className={`stock-indicator ${isLow ? 'low' : ''}`}>
      {stock}
    </div>
  )
}
