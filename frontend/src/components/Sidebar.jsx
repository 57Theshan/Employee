import React from "react";
import "./Sidebar.css";
import { HiSquares2X2, HiUserGroup } from "react-icons/hi2";
import { LuCalendarDays, LuMessageSquareText } from "react-icons/lu";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">RS-TECH</h2>

      

      <ul className="menu">
        <li>
          <HiSquares2X2 size={20} /> Dashboard
        </li>

        <li className="active">
          <HiUserGroup size={20} /> Employee
        </li>

        <li>
          <LuCalendarDays size={20} /> Calendar
        </li>

        <li>
          <LuMessageSquareText size={20} /> Messages
        </li>
      </ul>
    </aside>
  );
}
