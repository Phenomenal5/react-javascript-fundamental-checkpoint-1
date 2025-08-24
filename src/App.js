import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "./Image";
import Price from "./Price";
import Description from "./Description";
import Name from "./Name";

function App() {
  // User's first name
  let firstName = "Abdullahi";

  return (
    // Product card
    <div className="w-100 d-flex justify-content-center align-items-center flex-column">
      <Card className="mt-4" style={{ width: '25rem' }}>
        <Card.Body>
          {/* Product image */}
          <div>
            <Image />
          </div>
          <Card.Title>
            {/* Product name */}
            <Name />
          </Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            {/* Product price */}
            <Price />
          </Card.Subtitle>
          <Card.Text>
            {/* Product description */}
            <Description />
          </Card.Text>
        </Card.Body>
      </Card>
      {/* User greeting */}
      <div className="text-center mt-4">
        {firstName ? (
          <>
            <h3>Hello, {firstName}!</h3>
            <img
              src="https://avatars.githubusercontent.com/u/111268588?v=4"
              alt="Greeting"
              style={{ marginTop: "10px", borderRadius: "50%" }}
            />
          </>
        ) : (
          <h3>Hello, there!</h3>
        )}
      </div>
    </div>
  );
}

export default App;
