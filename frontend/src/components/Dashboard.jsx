
import React from 'react';

const ironOreListings = [
  {
    id: 1,
    image: 'public/black.png', // Replace with actual image path
    title: 'Fines Iron Ore',
    price: '₹ 25',
    priceUnit: '/Kilogram',
    specs: [
      { label: 'Moisture', value: '20 %' },
      { label: 'Fe (Min)', value: '60' },
      { label: 'Size', value: '0-300 mm' },
      { label: 'Moisture Level', value: 'Low Moisture' },
      { label: 'Proportion', value: '4.8g/cm3' },
    ],
    supplier: {
      name: 'Gogga Minerals & Chemicals',
      location: 'Hospet, Hospet, Dist. Vijayapura',
      gst: true,
      trustseal: true,
      experience: 23,
      rating: 4.1,
      ratingCount: 53,
      responseRate: 87,
    },
  },
  {
    id: 2,
    image: 'public/red.png',
    title: 'Iron Ore Fines',
    price: '₹ 2,100',
    priceUnit: '/Tonne',
    specs: [
      { label: 'Size', value: '3 mm' },
      { label: 'Physical State', value: 'Solid' },
      { label: 'Material', value: 'Iron' },
      { label: 'Color', value: 'Red' },
      { label: 'Country of Origin', value: 'Made in India' },
    ],
    supplier: {
      name: 'VKalp Exim',
      location: 'Vimal Nagar, Rajkot',
      gst: true,
      trustseal: true,
      experience: 11,
      rating: 4.2,
      ratingCount: 62,
      responseRate: 79,
    },
  },
];

const ListingCard = ({ item }) => (
  <div style={{
    display: 'flex',
    border: '1px solid #e0e0e0',
    borderRadius: 6,
    margin: '18px 0',
    background: '#fff',
  }}>
    <img src={item.image} alt={item.title} style={{ width: 220, height: 160, objectFit: 'cover', borderRadius: 6, margin: 18 }} />
    <div style={{ flex: 1, padding: 18 }}>
      <h2 style={{ color: '#2944ad', fontWeight: 600 }}>{item.title}</h2>
      <div style={{ fontSize: 22, fontWeight: 600, margin: '8px 0' }}>
        {item.price}
        <span style={{ fontSize: 16, fontWeight: 400 }}>{item.priceUnit}</span>
        <button style={{
          marginLeft: 18,
          border: '1.5px solid #2944ad',
          color: '#2944ad',
          borderRadius: 22,
          padding: '6px 15px',
          background: '#f5f6fb',
          cursor: 'pointer',
          fontWeight: 500,
        }}>
          Get Latest Price
        </button>
      </div>
      <table style={{ fontSize: 15 }}>
        <tbody>
          {item.specs.map((s, idx) => (
            <tr key={idx}>
              <td style={{ color: '#616161', paddingRight: 8 }}>{s.label}</td>
              <td style={{ fontWeight: 600 }}>{s.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <a href="#" style={{ fontSize: 15, color: '#2944ad', display: 'inline-block', marginTop: 10 }}>read more...</a>
    </div>
    <div style={{
      minWidth: 290,
      borderLeft: '1px solid #f0f0f0',
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'center',
    }}>
      <div style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 4 }}>{item.supplier.name}</div>
      <div style={{ color: '#4d4d4d', fontSize: 15, marginBottom: 12 }}>{item.supplier.location}</div>
      <div style={{ display: 'flex', gap: 9, alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 14, color: '#197d29' }}>{item.supplier.gst ? 'GST' : ''}</span>
        <span style={{
          background: '#f7f1e8',
          color: '#f9b72c',
          borderRadius: 7,
          fontSize: 12,
          fontWeight: 600,
          padding: '2px 5px',
        }}>
          {item.supplier.trustseal ? 'TrustSEAL Verified' : ''}
        </span>
      </div>
      <div style={{ fontSize: 15, marginBottom: 2 }}>
        <span>{item.supplier.experience} yrs</span>
      </div>
      <div style={{ fontSize: 17, marginBottom: 2, color: '#ffb400' }}>
        {'★'.repeat(Math.round(item.supplier.rating))}
        <span style={{ color: '#4d4d4d', fontWeight: 600, marginLeft: 4 }}>{item.supplier.rating}</span>
        <span style={{ fontSize: 14, fontWeight: 400, marginLeft: 4 }}>({item.supplier.ratingCount})</span>
      </div>
      <div style={{ color: '#37ad6c', fontWeight: 500, fontSize: 14, marginBottom: 16 }}>{item.supplier.responseRate}% Response Rate</div>
      <button style={{
        background: '#eafaf6',
        border: '1.5px solid #27ab83',
        color: '#027965',
        fontWeight: 600,
        padding: '10px 0',
        borderRadius: 7,
        marginBottom: 13,
        width: '100%',
        fontSize: 17,
        cursor: 'pointer',
      }}>View Mobile Number</button>
      <button style={{
        background: '#009688',
        color: '#fff',
        fontWeight: 600,
        border: 'none',
        borderRadius: 7,
        padding: '13px 0',
        width: '100%',
        fontSize: 17,
        cursor: 'pointer',
      }}>
        Contact Supplier<br /><span style={{ fontWeight: 400, fontSize: 13 }}>Request a quote</span>
      </button>
    </div>
  </div>
);

const popularFines = [
  {
    image: 'public/gold.png', // Replace with actual image path
    name: 'Iron Ore Fines, Physical State: Granules, Size: 0-...',
    price: '₹ 3,400/Tonne',
    supplier: 'Banerjee Impex',
    location: 'Rajarahat, West Bengal',
    newlyAdded: true,
  },
  {
    image: 'public/powder.png',
    name: 'Iron Ore Fines, Physical State: Lump, Size: 8 mm',
    price: '₹ 2,600/Tonne',
    supplier: 'Agarwal Trading Co.',
    location: 'Barbil, Odisha',
    newlyAdded: true,
  },
  {
    image: 'public/bg.png',
    name: 'Iron Ore Fines',
    price: '₹ 2,100/Tonne',
    supplier: 'VKalp Exim',
    location: 'Rajkot, Gujarat',
    newlyAdded: false,
  },
  {
    image: 'popular4.jpg',
    name: 'Powder Iron Ore Fines, Grade: 64-72% Fe,...',
    price: '₹ 3,500/Tonne',
    supplier: 'Link International',
    location: 'Bengaluru, Karnataka',
    newlyAdded: false,
  },
  {
    image: 'popular5.jpg',
    name: 'Fines Iron Ore, Physical State: Solid, 10 %',
    price: '₹ 10/kilogram',
    supplier: 'Gogga Minerals &...',
    location: 'Hospet, Karnataka',
    newlyAdded: false,
  },
  {
    image: 'popular6.jpg',
    name: 'Iron ore pellets Grade-63%, Physical State:...',
    price: '₹ 9,000/Tonne',
    supplier: 'Arun Enterprises',
    location: 'Bokaro Steel City,...',
    newlyAdded: false,
  },
];

const PopularIronOreFines = () => (
  <div style={{ background: '#f8f8fa', padding: '20px 6px 12px 6px', marginBottom: 18 }}>
    <h2 style={{ fontSize: 22, fontWeight: 600, color: '#222', marginBottom: 14 }}>Popular in Iron Ore Fines</h2>
    <div style={{ display: 'flex', gap: 12, overflowX: 'auto' }}>
      {popularFines.map((item, i) => (
        <div key={i} style={{
          minWidth: 200,
          maxWidth: 210,
          background: '#fff',
          borderRadius: 8,
          boxShadow: '0 2px 8px #eee',
          padding: 9,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          position: 'relative',
        }}>
          {item.newlyAdded && (
            <span style={{
              position: 'absolute',
              top: 8,
              left: 8,
              background: '#f9b72c',
              color: '#fff',
              fontWeight: 600,
              fontSize: 12,
              padding: '2px 9px',
              borderRadius: 9,
              zIndex: 10,
            }}>Newly Added</span>
          )}
          <img src={item.image} alt={item.name} style={{
            width: '100%',
            height: 90,
            objectFit: 'cover',
            borderRadius: 7,
            marginBottom: 7,
          }} />
          <div style={{ color: '#1e3892', fontWeight: 500, fontSize: 15, marginBottom: 7 }}>{item.name}</div>
          <div style={{ fontWeight: 700, color: '#222', fontSize: 17, marginBottom: 3 }}>{item.price}</div>
          <div style={{ fontSize: 14, color: '#555', marginBottom: 2 }}>{item.supplier}</div>
          <div style={{ fontSize: 13, color: '#999', marginBottom: 7 }}>{item.location}</div>
          <button style={{
            background: '#009688',
            color: '#fff',
            border: 'none',
            borderRadius: 7,
            marginTop: 'auto',
            width: '100%',
            padding: '8px',
            fontWeight: 600,
            fontSize: 15,
            cursor: 'pointer',
          }}>Contact Supplier</button>
        </div>
      ))}
    </div>
  </div>
);

const Dashboard = () => (
  <div style={{ background: '#f3f3f5', padding: 24 }}>
    <PopularIronOreFines />
    {ironOreListings.map(item => (
      <ListingCard key={item.id} item={item} />
    ))}
  </div>
);

export default Dashboard;
