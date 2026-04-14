export default function KapsalonHenk() {
  return (
    <>
      {/* Marquee */}
      <div className="marquee-wrap">
        <span className="marquee">
          ✂✂✂ WELKOM BIJ KAPSALON HENK ✂✂✂ OPEN MA-ZA 9:00-18:00 ✂✂✂ KNIPBEURT SLECHTS €12,50 ✂✂✂ BEL 020-1234567 ✂✂✂
        </span>
      </div>

      {/* Header */}
      <div className="header">
        <h1>✂ KAPSALON HENK ✂</h1>
        <p>⭐⭐⭐ De BESTE Kapper van Amsterdam Zuidoost!!! ⭐⭐⭐</p>
        <p style={{fontSize:"0.8rem", color:"#660000", marginTop:"4px"}}>
          <span className="blink">🔥 NIEUWE WEBSITE!!! 🔥</span>
        </p>
      </div>

      {/* Nav */}
      <div className="nav">
        <a href="#">HOME</a>
        <a href="#">OVER ONS</a>
        <a href="#">DIENSTEN</a>
        <a href="#">PRIJZEN</a>
        <a href="#">FOTOS</a>
        <a href="#">GASTENBOEK</a>
        <a href="#">CONTACT</a>
        <a href="#">LINKS</a>
      </div>

      {/* Hero banner */}
      <div className="hero-banner">
        <h2>✂ WELKOM BIJ KAPSALON HENK ✂</h2>
        <p style={{fontSize:"1rem", marginBottom:"8px"}}>Al 30 jaar uw vertrouwde kapper in Amsterdam Zuidoost!!!</p>
        <p style={{fontSize:"0.9rem", marginBottom:"12px", color:"#ffcc00"}}>
          Bel ons voor een GRATIS afspraak of loop gewoon binnen!!!
        </p>
        <div className="phone">📞 020-123 45 67</div>
        <p style={{fontSize:"0.8rem", marginTop:"8px", color:"#ffaaaa"}}>
          (WhatsApp ook mogelijk maar alleen op werkdagen)
        </p>
      </div>

      {/* Under construction */}
      <div className="under-construction">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Under_construction_graphic.gif/200px-Under_construction_graphic.gif"
          alt="Under Construction"
          style={{height:"40px"}}
        />
        <span style={{color:"#ffff00", fontSize:"0.85rem", padding:"8px", fontWeight:"bold"}}>
          🚧 PAGINA ONDER CONSTRUCTIE - BINNENKORT MEER!! 🚧
        </span>
      </div>

      {/* Main layout — table-based (intentionally old) */}
      <div className="table-layout">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="visitor-counter">
            👁 01337 bezoekers
          </div>

          <div className="sidebar-box">
            <h3>✂ DIENSTEN</h3>
            <ul>
              <li>Knippen heren</li>
              <li>Knippen dames</li>
              <li>Scheren</li>
              <li>Baard trimmen</li>
              <li>Highlights</li>
              <li>Kinderen</li>
            </ul>
          </div>

          <div className="sidebar-box">
            <h3>📅 OPENINGSTIJDEN</h3>
            <ul>
              <li>Ma: 9-18u</li>
              <li>Di: 9-18u</li>
              <li>Wo: 9-18u</li>
              <li>Do: 9-20u</li>
              <li>Vr: 9-18u</li>
              <li>Za: 9-17u</li>
              <li>Zo: GESLOTEN</li>
            </ul>
          </div>

          <div className="sidebar-box">
            <h3>🌟 ACTIE!!!</h3>
            <p style={{color:"#ff6600", fontWeight:"bold", fontSize:"0.9rem"}}>
              Dinsdag is seniorendag!<br/>
              <span style={{color:"#ffff00"}}>60+ korting 20%!!</span>
            </p>
          </div>

          <div className="sidebar-box" style={{textAlign:"center"}}>
            <a href="https://www.facebook.com" target="_blank" style={{color:"#6699ff"}}>
              Volg ons op<br/>
              <strong>FACEBOOK!!!</strong>
            </a>
          </div>
        </div>

        {/* Main content */}
        <div className="main-content">
          <div className="section-title">🌟 OVER KAPSALON HENK 🌟</div>
          <p style={{marginBottom:"12px", lineHeight:"1.6", color:"#ccccff", fontSize:"0.9rem"}}>
            Kapsalon Henk is al meer dan 30 jaar geleden begonnen door Henk van der Berg.
            Wij zijn gevestigd in het hart van Amsterdam Zuidoost en bedienen onze trouwe klanten
            al generaties lang. Onze kapper Henk heeft meer dan 35 jaar ervaring en kent alle
            moderne kapsels maar ook de klassieke stijlen!!!
          </p>
          <p style={{marginBottom:"16px", color:"#ffcc66", fontSize:"0.85rem", fontStyle:"italic"}}>
            "Bij ons bent u verzekerd van een gezellige sfeer en een topresultaat!!
            Geen afspraak nodig, gewoon binnenlopen!" - Henk
          </p>

          <div className="section-title">✂ ONZE DIENSTEN & PRIJZEN ✂</div>
          <div className="bad-grid">
            {[
              { name: "Knippen Heren", price: "€12,50", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=200&q=60" },
              { name: "Knippen Dames", price: "€18,00", img: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=200&q=60" },
              { name: "Baard Scheren", price: "€10,00", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=200&q=60" },
              { name: "Highlights", price: "€45,00", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=200&q=60" },
              { name: "Kinderen", price: "€8,00", img: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=200&q=60" },
              { name: "Baard Trimmen", price: "€8,00", img: "https://images.unsplash.com/photo-1519145897500-869c40ccb024?w=200&q=60" },
            ].map((service) => (
              <div key={service.name} className="bad-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={service.img} alt={service.name} />
                <div className="card-title">{service.name}</div>
                <div className="price-tag">{service.price}</div>
              </div>
            ))}
          </div>

          <div style={{marginTop:"20px"}}>
            <div className="section-title">📸 FOTO GALLERIJ 📸</div>
            <p style={{color:"#ffaaaa", textAlign:"center", fontSize:"0.85rem", marginBottom:"10px"}}>
              ⚠️ Foto&apos;s worden binnenkort toegevoegd!! Even geduld!!
            </p>
            <div style={{display:"flex", gap:"8px", flexWrap:"wrap"}}>
              {[
                "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=150&q=50",
                "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=150&q=50",
                "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=150&q=50",
                "https://images.unsplash.com/photo-1519145897500-869c40ccb024?w=150&q=50",
              ].map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt={`Foto ${i+1}`}
                  style={{
                    width:"120px", height:"90px",
                    objectFit:"cover",
                    border:"3px outset #ff6600",
                    filter:"saturate(3) contrast(1.8) brightness(0.6) blur(0.5px)",
                    imageRendering:"pixelated",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="contact-section">
        <h2>📞 CONTACT & ROUTEBESCHRIJVING 📞</h2>
        <table className="contact-table">
          <tbody>
            <tr>
              <td>Adres:</td>
              <td>Bijlmerdreef 1234<br/>1103 Amsterdam Zuidoost</td>
            </tr>
            <tr>
              <td>Telefoon:</td>
              <td><span className="blink">☎ 020-123 45 67</span></td>
            </tr>
            <tr>
              <td>Email:</td>
              <td>henk_kapper@hotmail.com</td>
            </tr>
            <tr>
              <td>WhatsApp:</td>
              <td>06-12345678 (alleen werkdagen)</td>
            </tr>
            <tr>
              <td>Parkeren:</td>
              <td>Parkeerplaats achter de Aldi, 10 min lopen</td>
            </tr>
          </tbody>
        </table>
        <p style={{marginTop:"12px", color:"#ffaaaa", fontSize:"0.85rem", textAlign:"center"}}>
          🗺️ Google Maps link: <a href="https://maps.google.com" target="_blank">klik hier (opent in nieuw venster)</a>
        </p>
      </div>

      {/* Guestbook */}
      <div className="guestbook">
        <h3>📖 GASTENBOEK (3 reacties)</h3>
        {[
          { author: "Maria123", date: "12-03-2009", text: "Henk is de beste!! Altijd zo gezellig en mijn haar ziet er super uit! Aanrader!!!" },
          { author: "JanDeKapper_fan", date: "05-01-2010", text: "Goed geprijsd en vriendelijk personeel. Wel wachten maar dat is oké." },
          { author: "SjorsAmsterdam", date: "28-02-2011", text: "Al 15 jaar klant en nooit teleurgesteld!! Henk is een vakman!!" },
        ].map((entry, i) => (
          <div key={i} className="guestbook-entry">
            <div className="author">{entry.author} <span className="date">- {entry.date}</span></div>
            <div className="text">{entry.text}</div>
          </div>
        ))}
        <p style={{marginTop:"10px", fontSize:"0.8rem", color:"#666699"}}>
          Wil je een bericht achterlaten? Stuur een email naar henk_kapper@hotmail.com!!!
        </p>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>© 2011 Kapsalon Henk - Alle rechten voorbehouden - Bijlmerdreef 1234, Amsterdam</p>
        <p style={{marginTop:"4px"}}>
          Website gemaakt door: <a href="#">mijn neef Kevin</a> | Beste bekeken in Internet Explorer 6.0
        </p>
        <p style={{marginTop:"4px"}}>
          <span className="blink" style={{color:"#ff0000"}}>★ GRATIS TELLER ★</span>
          <span style={{color:"#00ff00", marginLeft:"8px", fontFamily:"monospace"}}>01337 bezoekers</span>
        </p>
        <p style={{marginTop:"8px", color:"#444488", fontSize:"0.7rem"}}>
          Aangemaakt met Microsoft FrontPage 2003 | Hosting by Lycos Nederland
        </p>
      </div>
    </>
  );
}
