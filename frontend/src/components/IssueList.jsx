// components/IssueList.jsx
import React from "react";

function IssueList({ issues, onSelect }) {
  return (
    <div className="issue-list">
      {issues.map((item) => {
        const hasCoords =
          item.latitude !== undefined &&
          item.longitude !== undefined &&
          item.latitude !== null &&
          item.longitude !== null &&
          item.latitude !== "" &&
          item.longitude !== "";

        const mapUrl = hasCoords
          ? `https://staticmap.openstreetmap.de/staticmap.php?center=${encodeURIComponent(
              item.latitude
            )},${encodeURIComponent(item.longitude)}&zoom=15&size=400x200&markers=${encodeURIComponent(
              item.latitude
            )},${encodeURIComponent(item.longitude)},red-pushpin`
          : null;

        return (
          <div key={item._id} className="issue-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p>
              <strong>Status:</strong> {item.status} | <strong>Category:</strong> {item.category} | <strong>Priority:</strong> {item.priority || "Medium"}
            </p>
            <p>
              <strong>Location:</strong> {item.location}
              {hasCoords ? ` (${item.latitude}, ${item.longitude})` : ""}
            </p>
            {hasCoords && (
              <img
                src={mapUrl}
                alt={`Map of ${item.location}`}
                style={{ width: "100%", maxWidth: "400px", marginTop: "10px", borderRadius: "8px" }}
              />
            )}
            {onSelect && (
              <button onClick={() => onSelect(item)} style={{ marginTop: "10px" }}>
                Select to Assign
              </button>
            )}
            {item.photo && (
              <img
                src={`http://localhost:5000/uploads/${item.photo}`}
                alt="Issue"
                style={{ width: "100px", marginTop: "10px" }}
              />
            )}
            {item.completionPhoto && (
              <img
                src={`http://localhost:5000/uploads/completion/${item.completionPhoto}`}
                alt="Resolved"
                style={{ width: "100px", marginTop: "10px", marginLeft: "10px" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default IssueList;
