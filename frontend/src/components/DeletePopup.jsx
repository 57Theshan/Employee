import React from "react";
import "./DeletePopup.css";

const DeletePopup = ({ onCancel, onConfirm }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <img
          src="https://cdn-icons-png.flaticon.com/512/484/484611.png"
          className="popup-trash-icon"
          alt="delete"
        />

        <h3>Are you sure you want</h3>
        <h3>to Delete</h3>

        <div className="popup-buttons">
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>

          <button className="yes-btn" onClick={onConfirm}>
            Yes
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeletePopup;
