import styled from "styled-components";

export const Container = styled.div`
     margin: 40px;

    h1, h2, h3, h5, h6 {
        margin-bottom: 16px;
        font-size: 14px;
    }
    strong {
        margin-bottom: 16px;
        font-size: 16px;
    }

    ul {
        list-style: none;

        li {
            & + li {
                margin-top: 20px;
            }

        p {
            font-size: 14px;
            color: #444;
            margin-top: 8px;
        }

        a {
            display: inline-block;
            margin-top: 16px;
            text-decoration: none;
            color: #8257e6;
        }
    }
}
          
`;
