export default function Page() {
  return (
    <main style={{ fontFamily: 'sans-serif', backgroundColor: '#0b0b0b', color: 'white', padding: '3rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>GENYON is not a supplement. It’s an <em>organic algorithm.</em></h1>
      <p style={{ marginTop: '1rem', fontSize: '1.25rem', color: '#aaa' }}>Science, AI & nature — evolving inside your body.</p>
      <div style={{ marginTop: '2rem' }}>
        <button style={{ marginRight: '1rem', padding: '1rem 2rem', borderRadius: '8px', fontWeight: 'bold', backgroundColor: 'white', color: 'black' }}>Pre-order Now</button>
        <button style={{ padding: '1rem 2rem', borderRadius: '8px', fontWeight: 'bold', backgroundColor: 'transparent', color: 'white', border: '1px solid white' }}>B2B Partner – NDA</button>
      </div>
      <div style={{ marginTop: '3rem' }}>
        <img src="/bottles.jpg" alt="GENYON Bottles" style={{ maxWidth: '500px', margin: '0 auto' }} />
      </div>
    </main>
  )
}