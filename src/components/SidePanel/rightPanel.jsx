import React from 'react'
import samplePeople from "../../assets/data/peopleToFollow.json"

const rightPanel = () => {
  return (
    <div
      style={{
        background: "white",
        padding: "16px",
        borderRadius: "20px",
        width: "280px",
        marginTop: "40px",
        boxShadow: "0 0 8px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ marginBottom: "16px" }}>People You May Follow</h3>

      {samplePeople.map((person) => (
        <div
          key={person.id}
          style={{
            display: "grid",
            gridTemplateColumns: "50px 1fr auto",
            alignItems: "center",
            marginBottom: "16px",
            columnGap: "10px",
          }}
        >
          <img
            src={person.img}
            alt={person.name}
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <div>
            <strong>{person.name}</strong>
            <p style={{ margin: 0, fontSize: "12px", color: "gray" }}>
              {person.role}
            </p>
          </div>

          <button
            style={{
              background: "#162D3A",
              color: "white",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "12px",
            }}
          >
            Follow
          </button>
        </div>
      ))}
    </div>
  );
}

export default rightPanel
