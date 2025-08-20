import { useState } from "react";
import Header from "./components/header";
import Container from "./components/Container";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import Footer from "./components/Footer";

import "./App.css";

export default function App() {
  return (
    <div id="app-root">
      <Header />
      <Container>
        <LeftPanel />
        <RightPanel />
      </Container>
      <Footer/>

    </div>
  );
}


