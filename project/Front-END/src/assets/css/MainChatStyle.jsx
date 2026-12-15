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

export const MiddleSide = styled.div`
    width: 410px;
    height: 100vh;
    padding: 0;
    margin: 0;
    position: relative;
    left: 0;
    border-right: 1px solid #300058;
    background: var(--ultra-dark-purple);
    text-align: center;

    * {
        margin-top: 50px;
    }
`

export const SearchBoxInput = styled.input`
    width: 250px;
    padding: 10px;
    border: 2px solid var(--dark-purple);
    border-radius: 15px;
    background: var(--super-dark-purple);
    outline: none;
    padding-top: 15px;
    padding-bottom: 15px;
    color: white;

    :focus {
        outline: none;
    }
`

export const SearchButton = styled.button`
    width: 60px;
    height: 60px;
    margin-top: 50px;
    background: #0e001c !important;
    border-radius: 15px;
    border: 2px solid var(--dark-purple);
    cursor: pointer;

    i {
        font-size: 20px;
        color: #7c4bb7;
    }
`

export const MiddleTop = styled.div`
    text-align: right;
    margin-right: 20px;
    padding: 0;

    div {
        margin-top: -20px;
    }
`

export const ChatBox = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    width: 90%;
    margin: 10px auto;
    padding: 15px;
    direction: rtl;
    border-radius: 20px;
    cursor: pointer;
    box-sizing: border-box;
    height: 110px;
    border: 2px solid var(--ultra-dark-purple);

    * {
        margin-top: 0px;
    }

    .middle-chat-box-left-side-div {
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .middle-chat-box-left-side-div div {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .middle-chat-box-left-side-div div h3 {
        margin: 0;
        font-size: 20px;
        text-align: right;
    }

    .middle-chat-box-left-side-div div p {
        margin: 0;
        color: #9c81d4;
        text-align: right;
    }

    .send-date {
        color: #d2cbe1;
        margin: 5px 0 0;
        font-size: 13px;
    }

    &:hover,
    &.active {
        background: #1d0031;
        border: 2px solid #350058;
    }
`;

export const ChatBoxProfileImage = styled.img`
    width: 65px;
    height: 65px;
    object-fit: cover;
    border-radius: 50%;
`

export const UnreadedMessages = styled.div`
    margin-top: 13px;
    border-radius: 100%;
    width: 32px;
    height: 32px;
    background: var(--dark-purple);
    
    span {
        color: white;
        display:block;
        transform: translateY(4px);
    }
`