import './App.css';
import Card from "./components/Card";

function App(){
  return(
    <>
      <div className='cards'>
       
        <div className="cards-header">
          <h1>Nashwa Arshad</h1>
          <p>Full Stack Web Developer</p>
        </div>

        
        <div className="cards-grid">
          <Card image="https://seoimgak.mmtcdn.com/blog/sites/default/files/images/kabsa.jpg" title="Cooking" description="Cooking is one of my favorite hobbies. It brings me so much happiness."/>
          <Card image="https://images-cdn.ubuy.co.in/633accdf6056b6663d5403aa-nintendo-pikachu-yellow-edition-new.jpg" title="Playing Nintendo" description="I love playing handheld games and nintendo being one othem . It brings back so much of memories."/>
          <Card image="https://img.freepik.com/free-photo/sports-tools_53876-138077.jpg?semt=ais_hybrid&w=740&q=80" title="Sports" description="Sports makes my body feel energetic and calm."/>
          <Card image="https://media.self.com/photos/5f0885ffef7a10ffa6640daa/4:3/w_2560%2Cc_limit/travel_plane_corona.jpeg" title="Travel" description="It is such an exciting hobby. Getting to know the cultures is really fun and interesting."/>
        </div>
      </div>
    </>
  )
}

export default App;
