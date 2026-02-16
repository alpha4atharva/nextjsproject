export default async function Page() {
  try {
    const res = await fetch('http://localhost:3000/api/users', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    return <div>Data: {JSON.stringify(data)}</div>;
  } catch (err) {
    return <div>Error loading data. Make sure npm run dev is running!</div>;
  }
}