import Layout from "../components/Layout";
import SearchForm from "../components/SearchForm";

export default function Home() {
  return (
    <Layout>
      <h1>Home</h1>
      <p>Arquitectura por capas: <code>/router</code>, <code>/pages</code>, <code>/components</code>, <code>/ui</code>, <code>/hooks</code>, <code>/state</code>, <code>/lib</code>.</p>
      <SearchForm />
    </Layout>
  );
}
