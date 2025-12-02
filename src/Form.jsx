export default function Form() {
  return (
    <form className="form form-control">
        <div className="mb-3">
            <label className="form-label">Tytuł filmu:</label>
            <input type="text" className="form-control" placeholder="Wpisz tytuł"/>
        </div>
        <div className="mb-3">
            <label className="form-label">Rodzaj:</label>
            {/* <input type="text" className="form-control" placeholder="Wpisz rodzaj"/> */}
            <select className="form-select">
                <option>Akcja</option>
                <option>Komedia</option>
                <option>Dramat</option>
                <option>Horror</option>
            </select>
        </div>

        <button type="submit" className="btn btn-primary">Submit</button>
    </form>
  );

}
