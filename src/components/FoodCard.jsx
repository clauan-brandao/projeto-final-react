export default function FoodCard({ food }) {
  return (
  <div className="card h-100 shadow-sm">

      <img src={food.foto} className="card-img-top" alt={food.name} />
 
    <div className="card-body">
      <h5 className="card-title"> {food.name}</h5>
        

      <p className="card-text">{food.description}</p>

      <button className="btn btn-primary w-100">
        QUERO ESSA PEDRADA
      </button>
    </div>
  </div>
  );
}
