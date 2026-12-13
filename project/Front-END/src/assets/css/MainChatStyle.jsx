import styled from "styled-components";

export const LeftSide = styled.div`
    width: 150px;
    height: 100vh;
    padding: 0;
    margin: 0;
    position: relative;
    left: 0;
    border-right: 1px solid #300058;
    background: var(--super-dark-purple);
    text-align: center;

    * {
        margin-top: 50px;
    }
`

export const IconBox = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;

    width: 100px;
    height: 100px;
    margin: auto;

    border-radius: 15px;
    color: white;
    cursor: pointer;
    border: 2px solid var(--super-dark-purple);
    transition: background 0.2s ease;

    i {
        color: white;
        font-size: 22px;
    }

    * {
        margin-top: -10px;
    }

    p {
        margin: -7px;
        color: white;
    }
`;