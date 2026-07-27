import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";


function AdminDashboard() {

  const [stats, setStats] = useState<any>(null);


  useEffect(()=>{

  const fetchStats = async()=>{

    try{

      const response = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers:{
            Authorization:
            `Bearer ${localStorage.getItem("token")}`
          }
        }
      );


      console.log("Dashboard Response:", response.data);


      setStats(response.data);


    }
    catch(error:any){

      console.log(
        "Dashboard Error:",
        error.response?.data || error.message
      );

    }

  };


  fetchStats();


},[]);



  if(!stats){

    return <h2>Loading Dashboard...</h2>;

  }



  return (

    <div style={{padding:"20px"}}>


      <h1>
        Admin Dashboard
      </h1>


      <hr />



      <div
      style={{
        display:"grid",
        gridTemplateColumns:
        "repeat(4,1fr)",
        gap:"20px",
        marginTop:"30px"
      }}
      >


        <div style={cardStyle}>
          <h3>
            Users
          </h3>

          <h2>
            {stats.users}
          </h2>

        </div>



        <div style={cardStyle}>
          <h3>
            Products
          </h3>

          <h2>
            {stats.products}
          </h2>

        </div>



        <div style={cardStyle}>
          <h3>
            Orders
          </h3>

          <h2>
            {stats.orders}
          </h2>

        </div>



        <div style={cardStyle}>
          <h3>
            Revenue
          </h3>

          <h2>
            ₹{stats.revenue}
          </h2>

        </div>


      </div>




      <hr />



      <Link to="/admin/products">

        <button>
          Manage Products
        </button>

      </Link>



      <br/><br/>



      <Link to="/admin/orders">

        <button>
          Manage Orders
        </button>

      </Link>



    </div>

  );

}



const cardStyle = {

  padding:"20px",

  border:"1px solid #ddd",

  borderRadius:"10px",

  textAlign:"center" as const,

  background:"#fff",

  boxShadow:
  "0 4px 10px rgba(0,0,0,0.1)"

};



export default AdminDashboard;