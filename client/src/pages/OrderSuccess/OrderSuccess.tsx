import { Link } from "react-router-dom";


function OrderSuccess() {

  return (

    <div
      style={{
        textAlign: "center",
        marginTop: "80px",
        padding: "30px"
      }}
    >

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "15px",
          padding: "40px",
          maxWidth: "500px",
          margin: "auto",
          boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
        }}
      >

        <h1
          style={{
            color: "green",
            fontSize: "32px"
          }}
        >
          🎉 Order Placed Successfully!
        </h1>


        <p
          style={{
            fontSize: "18px",
            color:"#555"
          }}
        >
          Thank you for your purchase.
        </p>


        <div
          style={{
            background:"#f5f5f5",
            padding:"15px",
            borderRadius:"8px",
            margin:"20px 0"
          }}
        >

          <h3>
            Order Status
          </h3>

          <p>
            ⏳ Pending
          </p>

        </div>



        <Link to="/products">

          <button
            style={{
              padding:"12px 25px",
              background:"#1976d2",
              color:"white",
              border:"none",
              borderRadius:"8px",
              cursor:"pointer",
              fontSize:"16px"
            }}
          >
            Continue Shopping
          </button>

        </Link>


      </div>


    </div>

  );

}


export default OrderSuccess;