import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
    @font-face {
        font-family: IranSans;
        src: url('src/assets/font/IRANSansXV.woff') format('woff');
    }

    :root {
        --light-purple: #c37cd9;
        --dark-purple: #1d1b28;
        --super-dark-purple: rgba(6,3,16,.2);
        --ultra-dark-purple: #0a0013;
        --super-light-purple: #f5d4ff;
    }

    * {
        font-family: IranSans;
        transition: all 300ms ease-in-out;
        color: var(--light-purple);
	box-sizing:border-box;
	margin:0;
	direction:ltr;
    }
    
    html, body, #root {
        width: 100%;
        height: 100%;
        margin: 0;
        overflow: hidden;
    }

    body {
        background-image: url('src/assets/image/background.png');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
    }

    .center-box {
        position: absolute;
        inset: 0;
        margin: auto;
    }

    .flex {
        display: flex;
    }

    a {
        text-decoration: none;
        color: var(--light-purple);
    }
`
