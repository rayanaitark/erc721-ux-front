import { Routes, Route, Link } from "react-router-dom";
import ChainInfo from "./pages/ChainInfo";
import WrongNetwork from "./pages/WrongNetwork";
import FakeBayc from "./pages/FakeBayc";
import FakeBaycToken from "./pages/FakeBaycToken";
import FakeNefturians from "./pages/FakeNefturians";
import FakeNefturiansUser from "./pages/FakeNefturiansUser";
import FakeMeebits from "./pages/FakeMeebits";




function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>ERC721 UX</h1>

      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/chain-info">Chain Info</Link>{" | "}
        <Link to="/fakeBayc">Fake BAYC</Link>{" | "}
        <Link to="/fakeNefturians">Fake Nefturians</Link>{" | "}
        <Link to="/fakeMeebits">Fake Meebits</Link>{" | "}


      </nav>

      <Routes>
        <Route path="/chain-info" element={<ChainInfo />} />
        <Route path="/wrong-network" element={<WrongNetwork />} />
        <Route path="/fakeBayc" element={<FakeBayc />} />
        <Route path="/fakeBayc/:tokenId" element={<FakeBaycToken />} />
        <Route path="/fakeNefturians" element={<FakeNefturians />} />
        <Route path="/fakeMeebits" element={<FakeMeebits />} />

        <Route
  path="/fakeNefturians/:userAddress"
  element={<FakeNefturiansUser />}
      />


      </Routes>
    </div>
  );
}

export default App;
