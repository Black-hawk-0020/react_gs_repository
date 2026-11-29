import { useState } from "react";

function Cinema() {
  const [tickets, setTickets] = useState(1);
  const [isVip, setVip] = useState(false);
  const ticketPrice = isVip ? 300 : 200;
  const totalPrice = tickets * ticketPrice;
  function addTicket() {
    setTickets(tickets + 1);
  }
  function removeTicket() {
    if (tickets > 1) {
      setTickets(ti - 1);
    }
  }
  function changeTicket(e) {
    setVip(e.target.checked);
  }
  return (
    <div>
      <h1>Замовленння квитків</h1>
      <p>тип квитка: {isVip ? "vip" : "Звичайний"}</p>
      <p>Ціна 1 квитка: {ticketPrice} грн</p>
      <button onClick={removeTicket} disabled={tickets == 1}>
        -
      </button>
      <span>{tickets}</span>
      <button onClick={addTicket}>+</button>
      <div>
        {/* checked звязує зі станом  */}
        <label>
          <input type="checkbox" checked={isVip} onChange={changeTicket} />
          Обрати vip місця
        </label>
        <p>Загальна сума {totalPrice}грн</p>
        {tickets >= 3 && <p>Ви отримуєте бонус!!!</p>}
      </div>
    </div>
  );
}

export default Cinema;
