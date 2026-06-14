import Card from "../components/Card";
import Navbar from "../components/Navbar";
import Login from "./Login";

function Home(){
    return(
        <div>
            <Navbar />
            <main className="mt-24">
                <Card />
            </main>
        </div>
    );
}

export default Home