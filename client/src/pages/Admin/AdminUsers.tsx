import { useEffect, useState } from "react";
import {
  getAllUsers,
  deleteUser
} from "../../services/userService";
import AdminNavbar from "../../components/layout/AdminNavbar";


function AdminUsers(){

  const [users,setUsers] = useState<any[]>([]);


  useEffect(()=>{

    fetchUsers();

  },[]);



  const fetchUsers = async()=>{

    try{

      const data = await getAllUsers();

      console.log(
        "Users:",
        data
      );

      setUsers(data.users);


    }
    catch(error){

      console.log(error);

    }

  };



  const handleDelete = async(
    id:string
  )=>{


    const confirmDelete =
    window.confirm(
      "Delete this user?"
    );


    if(!confirmDelete)
      return;



    try{


      await deleteUser(id);


      alert(
        "User deleted successfully"
      );


      fetchUsers();


    }
    catch(error){

      console.log(error);

      alert(
        "Delete failed"
      );

    }


  };



return(

<div
  className="theme-page"
  style={{
    padding: "20px",
  }}
>
<AdminNavbar />

<h1>
Manage Users
</h1>


<hr/>


{
users.length===0?

<p>
No Users Found
</p>


:

<table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    background: "var(--card-bg)",
    color: "var(--text-color)",
  }}
>


<thead>

<tr>

<th>
Name
</th>

<th>
Email
</th>

<th>
Role
</th>

<th>
Action
</th>


</tr>

</thead>



<tbody>


{
users.map((user:any)=>(


<tr key={user._id}>


<td>
{user.name}
</td>


<td>
{user.email}
</td>


<td>
{user.role === "admin" ? "Admin" : "User"}
</td>



<td>

<button
onClick={()=>
handleDelete(user._id)
}
>
Delete
</button>


</td>


</tr>


))
}


</tbody>


</table>


}


</div>

);


}


export default AdminUsers;