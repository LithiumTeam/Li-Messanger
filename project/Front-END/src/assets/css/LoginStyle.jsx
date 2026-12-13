import styled from "styled-components";

export const LoginBox = styled.div`
    width: 500px;
    height: 500px;
    border-radius: 15px;
    border: 2px solid var(--dark-purple);
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
`;

export const LoginInput = styled.input`
    width: 270px;
    padding: 15px;
    border-radius: 60px;
    background: var(--super-dark-purple);
    border: 2px solid var(--dark-purple);
    outline:none;
    padding-right: 55px;
    margin-right: -10px;
    color: var(--super-light-purple);

    :focus {
        outline: none;
    }
`

export const RowLoginInputDiv = styled.div`
    margin-right: -10px;
    i {
        transform: translate(-32px,11px);
        font-size: 24px;
        color: var(--super-light-purple);
    }
`

export const LoginButton = styled.button`
    width: 340px;
    padding: 10px;
    padding-top: 15px;
    padding-bottom: 15px;
    border-radius: 60px;
    border: none;
    color: white;
    margin-right: 5px;
    background: linear-gradient(to right, var(--dark-purple), var(--light-purple));
    cursor: pointer;
`