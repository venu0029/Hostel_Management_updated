import React from "react";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Route } from "react-router-dom";
import { LinkContainer } from "react-router-bootstrap";
import SearchBox from "./searchBox";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../actions/userActions";

const Header = ({ history }) => {
  const dispatch = useDispatch();
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const logoutHandler = () => {
    dispatch(logout());
    history.push("/login");
  };
  return (
    <header>
      <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
        <Container>
          <LinkContainer to="/">
            <Navbar.Brand>Hostel Management</Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Route render={({ history }) => <SearchBox history={history} />} />
            <Nav className="ml-auto">
              {userInfo && (
                <NavDropdown title="Menu">
                  {/* Student Menu */}
                  {userInfo.userType === "student" && (
                    <>
                      <LinkContainer to="/complaints/new">
                        <NavDropdown.Item>Submit Complaint</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/complaints">
                        <NavDropdown.Item>My Complaints</NavDropdown.Item>
                      </LinkContainer>
                    </>
                  )}

                  {/* Repair Staff Menu */}
                  {userInfo.userType === "repair_staff" && (
                    <>
                      <LinkContainer to="/complaints">
                        <NavDropdown.Item>Manage Complaints</NavDropdown.Item>
                      </LinkContainer>
                    </>
                  )}

                  {/* Admin Menu */}
                  {(userInfo.userType === "admin" || userInfo.isAdmin) && (
                    <>
                      <LinkContainer to="/attendance">
                        <NavDropdown.Item>Take Attendance</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/addStudent">
                        <NavDropdown.Item>Add Student</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/analysis">
                        <NavDropdown.Item>Student Status Analysis</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/complaints">
                        <NavDropdown.Item>All Complaints</NavDropdown.Item>
                      </LinkContainer>
                      <LinkContainer to="/complaints/new">
                        <NavDropdown.Item>New Complaint</NavDropdown.Item>
                      </LinkContainer>
                    </>
                  )}
                </NavDropdown>
              )}
              {userInfo ? (
                <NavDropdown title={userInfo.name} id="username">
                  <LinkContainer to="/profile">
                    <NavDropdown.Item>Profile</NavDropdown.Item>
                  </LinkContainer>
                  {(userInfo.isAdmin || userInfo.userType === "admin") && (
                    <LinkContainer to="/userList">
                      <NavDropdown.Item>Users List</NavDropdown.Item>
                    </LinkContainer>
                  )}
                  <NavDropdown.Item onClick={logoutHandler}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <LinkContainer to="/login">
                  <Nav.Link>
                    <i className="fas fa-user"></i> Sign In
                  </Nav.Link>
                </LinkContainer>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
