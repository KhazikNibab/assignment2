import React from "react";
import { useParams } from "react-router-dom";
import NavbarEx from "../component/Navbar";

const LessonsDetail = () => {
  const { id } = useParams();
  return (
    <div>
      <NavbarEx />
      LessonsDetail {id}
    </div>
  );
};

export default LessonsDetail;
