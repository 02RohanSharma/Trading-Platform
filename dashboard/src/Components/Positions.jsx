import { useEffect, useState } from "react";
// import { holdings, positions } from "../data/data";
import axios from "axios";

function Positions() {

    const [allPositions, setAllPositions] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:8080/allPositions").then((res) => {
            setAllPositions(res.data);
            console.log(res.data);
        });
    }, []);

    return (
        <>
            <h3 className="title">Positions (2)</h3>

            <div className="order-table">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Instrument</th>
                            <th>Qty.</th>
                            <th>Avg.</th>
                            <th>LTP</th>
                            <th>P&L</th>
                            <th>Chg.</th>
                        </tr>
                    </thead>

                    {allPositions.map((stock, index) => {
                        const currVal = stock.price * stock.qty;
                        const isProfit = currVal - stock.avg * stock.qty;
                        const profClass = isProfit ? "profit" : "loss";
                        const dayClass = stock.isLoss ? "loss" : "profit";

                        return (
                            <tbody key={index}>
                                <tr>
                                    <td>{stock.product}</td>
                                    <td>{stock.name}</td>
                                    <td>{stock.qty}</td>
                                    <td>{stock.avg.toFixed(2)}</td>
                                    <td>{stock.price.toFixed(2)}</td>
                                    <td className={profClass}>{isProfit.toFixed(2)}</td>
                                    <td className={dayClass}>{stock.day}</td>
                                </tr>
                            </tbody>
                        );

                    })}
                </table>
            </div>
        </>
    );
};

export default Positions;