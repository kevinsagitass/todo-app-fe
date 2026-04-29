import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function FetchAPI() {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);

        await new Promise((res) => setTimeout(res, 2000));

        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });

        const data = await res.json();

        setUsers(data);
      } catch (err) {
        console.log(err);
      } finally {
        // Set Loading False
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);
  return (
    <>
      <NavLink
        style={({ isActive }) => ({
          color: isActive ? "red" : "black",
        })}
        to="/api"
      >API</NavLink>

      <div>
        {loading ? (
          <h1>Loading...</h1>
        ) : (
          users.map((user, index) => (
            <p key={index}>
              {user.name} - {user.email}
            </p>
          ))
        )}
      </div>
    </>
  );
}

export default FetchAPI;
