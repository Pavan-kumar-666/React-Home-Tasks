import React from "react";
import InstaLike from "./MyHooks/InstaLike";

export default function App() {
  return (
    <div>
      <InstaLike
        username="pavan_kumar"
        profileImage="https://i.pravatar.cc/150?img=12"
        postImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3wSKhSBce9Ml_33AgvPHenRpuK_6bWZSAoCVHNYzQ4w&s"
        caption="One of my favourite movies ❤️"
      />
    </div>
  );
}