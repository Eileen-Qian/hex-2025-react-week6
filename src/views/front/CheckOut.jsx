import axios from "axios";
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

import { useEffect, useState } from "react";
import { NavLink } from "react-router";

const fetchCart = async () => {
  const res = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
  return res.data.data;
};

function CheckOut() {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        const data = await fetchCart();
        setCart(data);
      } catch (error) {
        console.error(error);
      }
    };
    init();
  }, []);

  if (!cart) return <p className="text-center fs-2 mt-5">載入中...</p>;

  if (cart.carts.length === 0) {
    return (
      <>
        <p className="text-center fs-4 mt-5">購物車是空的</p>
        <NavLink className="nav-link" to="/products">
          <button className="btn btn-primary">前往選購</button>
        </NavLink>
      </>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">結帳頁面</h2>
      <NavLink className="nav-link text-end" to="/cart">
        <button className="btn btn-primary">回購物車</button>
      </NavLink>
      <div
        style={{
          maxHeight: "250px",
          overflowY: "auto",
        }}
      >
        <table className="table align-middle mb-0">
          <thead style={{ position: "sticky", top: 0, zIndex: 1 }}>
            <tr>
              <th style={{ width: "100px" }}>圖片</th>
              <th style={{ width: "200px" }}>品名</th>
              <th style={{ width: "200px" }}>數量</th>
              <th style={{ width: "120px" }}>小計</th>
            </tr>
          </thead>
          <tbody>
            {cart.carts.map((item) => (
              <tr key={item.id}>
                <td>
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.title}
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                    }}
                  />
                </td>
                <td>{item.product.title}</td>
                <td>
                  <span className="fs-3 text-primary">{item.qty}</span>
                </td>
                <td>NT$ {item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <table className="table align-middle mb-0">
        <tfoot>
          <tr>
            <td style={{ width: "500px" }}></td>
            <td></td>
            <td style={{ width: "200px" }} className="text-end fw-bold">
              總計
            </td>
            <td style={{ width: "200px" }} className="text-end fw-bold">
              NT$ {cart.final_total}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default CheckOut;
