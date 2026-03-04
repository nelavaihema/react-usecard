import Student from "./component/Student";
import UseCard from "./component/UseCard";
import "./App.css";

const skills = ["react", "html"];

const user = {
  city: "Bangalore",
  country: "India",
};

function App() {
  return (
    <>
      <UseCard
        username="Hema"
        age={23}
        isLoggedIn={true}
        userInfo={user}
        skills={skills}
      />

      <Student name="Hema" city="Ban" />
      <br />
      <Student name="Anuma" city="Bchen" />
    </>
  );
}

export default App;