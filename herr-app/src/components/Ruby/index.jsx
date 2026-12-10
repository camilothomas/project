import React from 'react';
import styled from 'styled-components';

class Ruby extends React.Component {
  render() {
    return (
      <StyledCard>
        {this.props.name}
        <h2>
          Pick Me
        </h2>
      </StyledCard>
    );
  }
}

const StyledCard = styled.div`
  background: #FFE0B2;
  border-radius: 3px;
  border: 0;
  padding: 10px 30px;
  margin: 1.5em;
  box-shadow: 0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12);
  font-family: "Roboto", "Helvetica", "Arial", sans-serif;
  color: rgba(0, 0, 0, 0.87);
`;

export default Ruby;
