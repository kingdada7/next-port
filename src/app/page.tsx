// pages/index.js

import Navbar from "../components/Navbar";


export default function Home() {
  return (
    <>
      <Navbar />
      <div >
        {/* <Image src="/profile.jpg" alt="Profile" width={200} height={200} /> */}
        <h1>Hi, I'm Jane Doe</h1>
        <p>Full Stack Developer passionate about creating web applications.</p>
      </div>
    </>
  );
}
