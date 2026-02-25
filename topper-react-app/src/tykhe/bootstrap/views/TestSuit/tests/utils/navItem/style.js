import styled from "@emotion/styled";

export const NavLink = styled.div`
    width: 100%;
    outline: none;
    border: none;
    background: transparent;
    cursor: pointer;
    padding: 0.8rem 1.25rem;
    text-decoration: none;
    display: flex;
    align-items: center;

    :hover {
        background-color: #1e3a8a;
    }

    .active {
        color: #dbeafe;
        background-color: #1e3a8a;
    }

`