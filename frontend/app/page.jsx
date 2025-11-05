import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>Crubotics – Gov Edition</h1>
      <p>Aligned to Trinidad & Tobago AI Agriculture Initiative</p>
      <ul>
        <li><Link href="/youth">Youth Projects</Link></li>
        <li><Link href="/payments">Payments</Link></li>
        <li><Link href="/export">Export Compliance</Link></li>
        <li><Link href="/fleet">Fleet Ops</Link></li>
      </ul>
    </div>
  );
}
