import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  background: #222;
  padding: 10px;
`;

function Navbar() {
  return (
    <Nav className="d-flex justify-content-between">
      <Link className="text-white" to="/">TriShop</Link>
      <div>
        <Link className="text-white mx-2" to="/cart">Cart</Link>
        <Link className="text-white mx-2" to="/login">Login</Link>
      </div>
    </Nav>
  );
}

export default Navbar;
