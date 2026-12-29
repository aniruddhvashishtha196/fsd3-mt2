import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

export default function ReportItem() {
  const navigate = useNavigate();

  const handleCreate = async (form) => {
    await createItem(form);
    navigate("/browse", { state: { message: "Your item report was submitted successfully." } });
  };

  return (
    <main className="page-container narrow">
      <div className="page-heading">
        <p className="eyebrow">HELP THE CAMPUS COMMUNITY</p>
        <h1>Report an Item</h1>
        <p>Share the details below so the owner or finder can connect.</p>
      </div>
      <ItemForm onSubmit={handleCreate} />
      <footer className="site-footer">ABES Engineering College · Roll No: 2500320100196 · Aniruddh Vashishtha</footer>
    </main>
  );
}
