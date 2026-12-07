import React, { createContext, useContext, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Instagram, Mail, Menu, Minus, Plus, Search, ShoppingBag, Trash2, User, X } from 'lucide-react'

const images = {
  hero: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1800&q=85',
  personalGiftBox: '/personalised-giftbox.jpg',
  romance: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85',
  quirky: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=85',
  people: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85',
  artsy: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85',
  birthday: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=85',
  love: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=85',
  beginnings: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85',
  because: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85',
  maker1: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85',
  maker2: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85',
  maker3: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
}

const seedMakers = [
  { id: 1, name: 'Meera Creates', craft: 'Crochet artist', shortBio: 'Soft, handmade blooms and tiny comforts, made slowly in her sunny studio.', bio: 'Meera turns soft yarn into flowers that keep their colour long after the occasion.', product: 'Handmade crochet blooms', image: images.maker1 },
  { id: 2, name: 'The Paper Parlour', craft: 'Illustrator & storyteller', shortBio: 'Whimsical illustrations and personalised paper keepsakes for everyday moments.', bio: 'A tiny studio creating illustrated postcards, archive books and paper keepsakes rooted in real stories.', product: 'Illustrated stationery', image: images.maker2 },
  { id: 3, name: 'Studio Nook', craft: 'Memory curator', shortBio: 'Tiny museums, flipbooks and tactile treasures built around real stories.', bio: 'Nisha builds tactile memory objects that make photographs feel wonderfully present.', product: 'Memory keepsakes', image: images.maker3 },
]

const seedProducts = [
  { id: 1, name: 'Our Story Magazine', price: 699, category: 'Sentimental', feeling: 'For the hopeless romantics', occasion: 'Love Notes', personal: true, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85', description: 'A mini magazine made from your favourite memories, photographs, stories and inside jokes.', detail: 'Created like a tiny published story of your relationship, friendship or family. Choose the photographs, captions and cover, and we will turn them into a keepsake they will open again and again.' },
  { id: 2, name: 'Little Memory Museum', price: 899, category: 'Keepsakes', feeling: 'For your forever people', occasion: 'Just Because', personal: true, image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85', description: 'A tiny display of moments worth keeping.', detail: 'A petite museum-style composition featuring your chosen photographs and captions, thoughtfully arranged to celebrate the moments that made it yours.' },
  { id: 3, name: 'Moments in Motion', price: 399, category: 'Keepsakes', feeling: 'For the hopeless romantics', occasion: 'Birthday Energy', personal: true, image: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?auto=format&fit=crop&w=900&q=85', description: 'Your favourite photographs transformed into a cute little flipbook.', detail: 'Pick a sequence of photographs and a cover line. Each small page becomes a playful flicker of shared memories.' },
  { id: 4, name: 'Forever Blooms', price: 599, category: 'Handmade', feeling: 'For the artsy souls', occasion: 'Love Notes', personal: true, image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85', description: 'Handmade crochet flowers that become keepsakes.', detail: 'Crocheted by hand and wrapped in soft, tactile paper, these blooms stay bright long after the occasion has passed.' },
  { id: 5, name: 'Bestie Archive', price: 549, category: 'Sentimental', feeling: 'For your forever people', occasion: 'Birthday Energy', personal: true, image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85', description: 'A friendship yearbook filled with photographs, funny awards and favourite quotes.', detail: 'Your friendship, archived beautifully. Add names, photographs and the tiny stories only the two of you understand.' },
  { id: 6, name: 'The Little Surprise Box', price: 799, category: 'Creative Finds', feeling: 'For the quirky ones', occasion: 'Just Because', personal: true, image: 'https://images.unsplash.com/photo-1513889962558-2ed4c1c1debc?auto=format&fit=crop&w=900&q=85', description: 'A themed box filled with unexpected little treasures.', detail: 'Choose a theme and colour palette, and we will fill a carefully wrapped box with a joyful mix of useful and delightfully unexpected finds.' },
  { id: 7, name: 'Tiny Trinket Tray', price: 449, category: 'Creative Finds', feeling: 'For the quirky ones', occasion: 'New Beginnings', personal: false, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85', description: 'A hand-finished tray for tiny treasures and everyday rituals.', detail: 'A colourful little resting place for rings, keepsakes and the objects that gather meaning over time.' },
  { id: 8, name: 'Postcard of Us', price: 299, category: 'Handmade', feeling: 'For the hopeless romantics', occasion: 'Love Notes', personal: true, image: 'https://images.unsplash.com/photo-1532153259564-a5f24f4fcb18?auto=format&fit=crop&w=900&q=85', description: 'A personalised illustrated postcard for words that deserve to be kept.', detail: 'Send a single, meaningful message with a hand-illustrated portrait or scene made especially for them.' },
]

const ShopContext = createContext(null)

function formatPrice(value) { return `₹${Number(value).toLocaleString('en-IN')}` }

function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  const update = (next) => {
    setValue(previous => {
      const resolved = typeof next === 'function' ? next(previous) : next
      localStorage.setItem(key, JSON.stringify(resolved))
      return resolved
    })
  }
  return [value, update]
}

function Header({ cartCount }) {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const navigate = useNavigate()
  const submitSearch = (event) => {
    event.preventDefault()
    const q = new FormData(event.currentTarget).get('q')?.trim()
    if (q) { navigate(`/shop?q=${encodeURIComponent(q)}`); setSearchOpen(false) }
  }
  return (
    <header className="header">
      <Link className="brand" to="/">CustomNest</Link>
      <nav className={open ? 'nav open' : 'nav'}>
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
        <NavLink to="/box" onClick={() => setOpen(false)}>Build Your Own Box</NavLink>
        <NavLink to="/makers" onClick={() => setOpen(false)}>Meet the Makers</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>About Us</NavLink>
        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
      </nav>
      <div className="header-actions">
        <button className="icon-button" aria-label="Search" onClick={() => setSearchOpen(true)}><Search size={20} /></button>
        <Link className="icon-button bag" aria-label="Shopping bag" to="/cart"><ShoppingBag size={20} />{cartCount > 0 && <span>{cartCount}</span>}</Link>
        <button className="icon-button menu-button" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {searchOpen && <div className="search-overlay" onMouseDown={() => setSearchOpen(false)}>
        <form onMouseDown={e => e.stopPropagation()} onSubmit={submitSearch}>
          <Search size={22} />
          <input name="q" autoFocus placeholder="Search thoughtful gifts" />
          <button type="button" onClick={() => setSearchOpen(false)}><X /></button>
        </form>
      </div>}
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div><Link className="brand footer-brand" to="/">CustomNest</Link><p>Little things. Big feelings.</p></div>
        <div><h4>Discover</h4><Link to="/shop">Shop</Link><Link to="/box">Build Your Own Box</Link><Link to="/makers">Meet the Makers</Link></div>
        <div><h4>CustomNest</h4><Link to="/about">About Us</Link><Link to="/contact">Contact</Link><Link to="/faq">FAQs</Link></div>
        <div><h4>Good to know</h4><Link to="/shipping">Shipping & Returns</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
      </div>
      <div className="footer-bottom"><span>© 2026 CustomNest</span><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={18} /> Instagram</a></div>
    </footer>
  )
}

function PageShell({ children }) {
  return <><Header cartCount={useContext(ShopContext)?.cartCount || 0} /><main>{children}</main><Footer /></>
}

function ProductCard({ product }) {
  const { addToCart } = useContext(ShopContext)
  return (
    <article className="product-card">
      <Link className="product-image" to={`/product/${product.id}`}><img src={product.image} alt={product.name} />{product.personal && <span className="personal-tag">Personalise</span>}</Link>
      <div className="product-info">
        <div className="product-title"><Link to={`/product/${product.id}`}>{product.name}</Link><span>{formatPrice(product.price)}</span></div>
        <p>{product.description}</p>
        <div className="card-actions"><Link to={`/product/${product.id}`}>View Details</Link><button onClick={() => addToCart(product)}>Add to Cart</button></div>
      </div>
    </article>
  )
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">{eyebrow && <span>{eyebrow}</span>}<h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function Home({ products, makers }) {
  const feelings = [
    ['For the hopeless romantics', 'Love notes, memories and meaningful details.', images.romance],
    ['For the quirky ones', 'Unexpected finds with plenty of personality.', images.quirky],
    ['For your forever people', 'Little reminders of your favourite people.', images.people],
    ['For the artsy souls', 'Handmade pieces and creative treasures.', images.artsy],
  ]
  const occasions = [['Birthday Energy', images.birthday], ['Love Notes', images.love], ['New Beginnings', images.beginnings], ['Just Because', images.because]]
  const makerCards = makers.slice(0, 3)
  return (
    <>
      <section className="hero">
        <img src={images.hero} alt="Curated gift box with flowers and a handwritten note" />
        <div className="hero-shade" />
        <div className="hero-content"><span className="eyebrow">CustomNest</span><h1>Little things.<br />Big feelings.</h1><p className="hero-subtitle">Find gifts that feel like they were made just for them.</p><p>Thoughtful keepsakes, creative finds and handmade surprises from independent makers.</p><div className="hero-buttons"><Link className="button primary" to="/shop">Explore the collection</Link><Link className="button secondary" to="/box">Build your own box</Link></div></div>
      </section>

      <section className="section">
        <SectionHeading title="There's a little something for everyone." />
        <div className="feeling-grid">{feelings.map(([title, text, image]) => <Link className="feeling-card" to={`/shop?feeling=${encodeURIComponent(title)}`} key={title}><img src={image} alt="" /><div><h3>{title}</h3><p>{text}</p><span>Explore <ArrowRight size={14} /></span></div></Link>)}</div>
      </section>

      <section className="section edit-section">
        <SectionHeading eyebrow="The CustomNest Edit" title="A few things we're currently obsessed with." />
        <div className="product-grid">{products.slice(0, 6).map(product => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="box-feature">
        <div className="box-feature-copy"><span className="eyebrow">Make it personal</span><h2>Your box.<br />Your little world.</h2><p>Pick the things that remind you of them. Add a note, choose a keepsake and create a gift that feels completely yours.</p><Link className="button dark" to="/box">Build a gift box</Link></div>
        <div className="box-feature-image"><img src={images.personalGiftBox} alt="Personalised gift box filled with thoughtful keepsakes" /><div className="box-note">Wrapped with care</div></div>
      </section>

      <section className="section">
        <SectionHeading title="For every reason to make someone smile." />
        <div className="occasion-grid">{occasions.map(([name, image]) => <Link className="occasion-card" key={name} to={`/shop?occasion=${encodeURIComponent(name)}`}><img src={image} alt="" /><div><h3>{name}</h3><span>Explore <ArrowRight size={14} /></span></div></Link>)}</div>
      </section>

      <section className="section makers-section">
        <SectionHeading eyebrow="Meet the makers" title="Made by little businesses. Picked with lots of love." text="CustomNest brings together independent artists and creative makers who make thoughtful things with care." />
        <div className="maker-grid">{makerCards.map(maker => <article className="maker-card" key={maker.id}><img src={maker.image} alt={maker.name} /><span>{maker.craft}</span><h3>{maker.name}</h3><p>{maker.shortBio}</p><Link to="/makers">Explore maker <ArrowRight size={14} /></Link></article>)}</div>
      </section>

      <section className="final-cta"><div><span className="eyebrow">Made to mean more</span><h2>Make someone's day a little more special.</h2><p>Find a thoughtful gift, support a creative maker and make a memory worth keeping.</p><Link className="button primary" to="/shop">Find your little something</Link></div></section>
    </>
  )
}

function Shop({ products }) {
  const params = new URLSearchParams(window.location.search)
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [feeling, setFeeling] = useState(params.get('feeling') || 'All')
  const [occasion, setOccasion] = useState(params.get('occasion') || 'All')
  const [maxPrice, setMaxPrice] = useState(999)
  const [sort, setSort] = useState('featured')
  const [query, setQuery] = useState(params.get('q') || '')

  let filtered = products.filter(p =>
    (category === 'All' || p.category === category) &&
    (feeling === 'All' || p.feeling === feeling) &&
    (occasion === 'All' || p.occasion === occasion) &&
    p.price <= maxPrice &&
    (!query || `${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase()))
  )
  if (sort === 'low') filtered = [...filtered].sort((a,b) => a.price-b.price)
  if (sort === 'high') filtered = [...filtered].sort((a,b) => b.price-a.price)

  return (
    <div className="shop-page page-width">
      <div className="shop-hero"><span>Curated with care</span><h1>The little-gift collection</h1></div>
      <div className="shop-toolbar">
        <label className="shop-search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search gifts" /></label>
        <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select>
      </div>
      <div className="shop-layout">
        <aside className="filters">
          <h3>Filter by</h3>
          <label>Category<select value={category} onChange={e => setCategory(e.target.value)}><option>All</option>{[...new Set(products.map(p => p.category))].map(v => <option key={v}>{v}</option>)}</select></label>
          <label>Feeling<select value={feeling} onChange={e => setFeeling(e.target.value)}><option>All</option>{[...new Set(products.map(p => p.feeling))].map(v => <option key={v}>{v}</option>)}</select></label>
          <label>Occasion<select value={occasion} onChange={e => setOccasion(e.target.value)}><option>All</option>{[...new Set(products.map(p => p.occasion))].map(v => <option key={v}>{v}</option>)}</select></label>
          <label>Maximum price <strong>{formatPrice(maxPrice)}</strong><input type="range" min="299" max="999" step="100" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} /></label>
          <button className="text-button" onClick={() => {setCategory('All');setFeeling('All');setOccasion('All');setMaxPrice(999);setQuery('')}}>Clear filters</button>
        </aside>
        <div><p className="result-count">{filtered.length} thoughtful find{filtered.length === 1 ? '' : 's'}</p><div className="product-grid shop-grid">{filtered.map(p => <ProductCard key={p.id} product={p} />)}</div>{filtered.length === 0 && <div className="empty-state"><h3>No little finds here just yet</h3><p>Try widening your filters.</p></div>}</div>
      </div>
    </div>
  )
}

function ProductDetail({ products }) {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const { addToCart } = useContext(ShopContext)
  const [qty, setQty] = useState(1)
  const [personalisation, setPersonalisation] = useState('')
  if (!product) return <div className="page-width empty-state"><h1>We couldn't find that gift</h1><Link className="button dark" to="/shop">Back to shop</Link></div>
  return (
    <div className="product-page page-width">
      <Link className="back-link" to="/shop"><ArrowLeft size={16}/> Back to the collection</Link>
      <div className="product-detail">
        <div className="detail-image"><img src={product.image} alt={product.name}/></div>
        <div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p className="detail-price">{formatPrice(product.price)}</p><p className="detail-description">{product.detail}</p>
          {product.personal && <label className="personalisation">Personalisation notes<textarea value={personalisation} onChange={e => setPersonalisation(e.target.value)} placeholder="Names, colours, memories or your special request..." /></label>}
          <div className="purchase-row"><div className="quantity"><button onClick={() => setQty(Math.max(1, qty-1))}><Minus size={16}/></button><span>{qty}</span><button onClick={() => setQty(qty+1)}><Plus size={16}/></button></div><button className="button dark add-detail" onClick={() => addToCart(product, qty, personalisation)}>Add to cart — {formatPrice(product.price*qty)}</button></div>
          <div className="delivery-note"><strong>Thoughtfully made</strong><span>Ready to dispatch in 3–5 working days</span></div>
        </div>
      </div>
      <section className="related"><SectionHeading eyebrow="You might also love" title="A few more little things" /><div className="product-grid">{products.filter(p => p.id !== product.id).slice(0,3).map(p => <ProductCard key={p.id} product={p}/>)}</div></section>
    </div>
  )
}

function BoxBuilder() {
  const { addToCart } = useContext(ShopContext)
  const [pack, setPack] = useState('The Thoughtful Box')
  const [selected, setSelected] = useState(['Crochet flower'])
  const [theme, setTheme] = useState('Soft memories')
  const [message, setMessage] = useState('')
  const [recipient, setRecipient] = useState('')
  const packages = {
    'Mini Box': { price: 399, description: 'A gift box with tissue wrapping and 1 keepsake of your choice.' },
    'The Thoughtful Box': { price: 699, description: 'A ribbon-wrapped box with tissue, 3 keepsakes and a personalised card.' },
    'The Everything Box': { price: 999, description: 'A premium gift box with ribbon, 5 keepsakes and a personalised card.' },
  }
  const extras = [
    { name:'Handwritten letter', price:149, description:'A 1-page letter written in a hand-picked style.' },
    { name:'Mini photo print', price:99, description:'One 4 x 6 inch print of your favourite memory.' },
    { name:'Crochet flower', price:199, description:'A handmade, long-lasting flower tied with a ribbon.' },
    { name:'Tiny trinket', price:129, description:'A small surprise keepsake chosen for your theme.' },
    { name:'Personalised postcard', price:149, description:'A postcard with your message and a custom name or title.' },
    { name:'Surprise item', price:179, description:'A themed item selected especially for the recipient.' },
  ]
  const toggle = (item) => setSelected(s => s.includes(item) ? s.filter(v => v !== item) : [...s,item])
  const customTotal = packages[pack].price + extras.reduce((sum,e) => selected.includes(e.name) ? sum+e.price : sum,0)
  return (
    <div className="builder-page">
      <div className="builder-hero"><span>Build Your Own Box</span><h1>Your box. Your little world.</h1></div>
      <div className="builder-layout page-width">
        <div className="builder-options">
          <section><span className="step">01</span><h2>Choose a box</h2><div className="package-grid">{Object.entries(packages).map(([name,item]) => <button className={pack===name?'package active':'package'} onClick={() => setPack(name)} key={name}><strong>{name}</strong><span>{formatPrice(item.price)}</span><small>{item.description}</small></button>)}</div></section>
          <section><span className="step">02</span><h2>Fill it with meaning</h2><div className="extras-grid">{extras.map(e => <button className={selected.includes(e.name)?'extra active':'extra'} onClick={() => toggle(e.name)} key={e.name}><span className="extra-check">{selected.includes(e.name)?'✓':'+'}</span><div><strong>{e.name}</strong><small>{formatPrice(e.price)}</small><em>{e.description}</em></div></button>)}</div></section>
          <section><span className="step">03</span><h2>Add the feeling</h2><div className="theme-row">{['Soft memories','Birthday joy','Romantic','Quirky'].map(t => <button className={theme===t?'theme active':'theme'} onClick={() => setTheme(t)} key={t}>{t}</button>)}</div><label>Recipient name<input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="Who is this little world for?" /></label><label>Your note<textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Write something they will keep..." /></label></section>
        </div>
        <aside className="box-summary">
          <div className="box-preview"><img src={images.personalGiftBox} alt={`Personalised ${pack} preview`} /><div className="box-preview-label">{theme}</div></div>
          <h3>Your little box</h3>
          <p className="box-description">{packages[pack].description}</p>
          <ul className="price-breakdown">
            <li><span><strong>{pack}</strong><small>Box and wrapping</small></span><strong>{formatPrice(packages[pack].price)}</strong></li>
            {extras.filter(e => selected.includes(e.name)).map(e => <li key={e.name}><span><strong>{e.name}</strong><small>{e.description}</small></span><strong>{formatPrice(e.price)}</strong></li>)}
          </ul>
          {recipient && <p className="recipient">Made for <strong>{recipient}</strong></p>}
          {message && <p className="recipient box-note-preview">Note: <strong>{message}</strong></p>}
          <div className="summary-total"><span>Estimated total</span><strong>{formatPrice(customTotal)}</strong></div>
          <button className="button dark full" onClick={() => addToCart({id:`box-${Date.now()}`,name:`Custom Box · ${pack}`,price:customTotal,image:images.personalGiftBox,personalisation:`Theme: ${theme}; Recipient: ${recipient}; Note: ${message}; Hamper items: ${selected.join(', ')}`,description:`${theme}; ${selected.join(', ')}; Recipient: ${recipient}; Note: ${message}`})}>Add customised box</button>
        </aside>
      </div>
    </div>
  )
}

function Cart() {
  const { cart, setCart } = useContext(ShopContext)
  const total = cart.reduce((sum,item) => sum + item.price*item.qty,0)
  const updateQty = (index,delta) => setCart(items => items.map((item,i) => i===index ? {...item,qty:Math.max(1,item.qty+delta)} : item))
  return (
    <div className="cart-page page-width"><h1>Your little bag</h1>{cart.length === 0 ? <div className="empty-state"><ShoppingBag size={42}/><h2>Your bag is waiting for something thoughtful</h2><Link className="button dark" to="/shop">Explore gifts</Link></div> :
      <div className="cart-layout"><div className="cart-items">{cart.map((item,index) => <article className="cart-item" key={`${item.id}-${index}`}><img src={item.image} alt={item.name}/><div><h3>{item.name}</h3>{item.personalisation && <p>{item.personalisation}</p>}<p>{item.description?.slice(0,90)}</p><div className="quantity"><button onClick={() => updateQty(index,-1)}><Minus size={15}/></button><span>{item.qty}</span><button onClick={() => updateQty(index,1)}><Plus size={15}/></button></div></div><strong>{formatPrice(item.price*item.qty)}</strong><button className="remove" onClick={() => setCart(items => items.filter((_,i) => i!==index))}><Trash2 size={17}/></button></article>)}</div><aside className="order-summary"><h3>Order summary</h3><div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><div><span>Shipping</span><span>Calculated at checkout</span></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><Link className="button dark full" to="/checkout">Continue to checkout</Link><Link className="continue" to="/shop">Continue shopping</Link></aside></div>}</div>
  )
}

function Checkout() {
  const { cart, setCart, addOrder } = useContext(ShopContext)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const total = cart.reduce((sum,item) => sum + item.price*item.qty,0)
  const submit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (!data.name || !data.email || !data.address || !data.city || !data.pincode) { setError('Please complete all required delivery details.'); return }
    addOrder({ id: `CN-${Date.now().toString().slice(-6)}`, customer: data.name, email: data.email, total, status: 'Received', items: cart.length })
    setDone(true); setCart([])
  }
  if (done) return <div className="page-width empty-state confirmation"><div>✓</div><h1>Your gift request is saved</h1><p>This is a demo checkout. No payment was collected and no real order was sent.</p><Link className="button dark" to="/shop">Return to the collection</Link></div>
  return (
    <div className="checkout-page page-width"><h1>Checkout</h1><form className="checkout-layout" onSubmit={submit}><div className="checkout-form"><h2>Delivery details</h2><div className="form-grid"><label>Full name *<input name="name" required/></label><label>Email address *<input name="email" type="email" required/></label><label>Phone number<input name="phone" type="tel"/></label><label>Postal code *<input name="pincode" required/></label><label className="wide">Address *<input name="address" required/></label><label>City *<input name="city" required/></label><label>State<select name="state"><option>Delhi</option><option>Karnataka</option><option>Maharashtra</option><option>Tamil Nadu</option><option>Other</option></select></label></div><h2>Payment</h2><div className="payment-placeholder"><strong>Payment integration coming soon</strong><p>This storefront does not collect or process payments yet.</p></div>{error && <p className="form-error">{error}</p>}<button className="button dark" type="submit">Save order request</button></div><aside className="order-summary"><h3>Order summary</h3>{cart.map((item,i) => <div className="checkout-line" key={i}><span>{item.qty} × {item.name}</span><strong>{formatPrice(item.price*item.qty)}</strong></div>)}<div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div></aside></form></div>
  )
}

function Makers({ makers }) {
  return <div className="makers-page"><section className="makers-hero"><div><span>Independent, heartfelt, human</span><h1>People behind the little things.</h1></div></section><div className="page-width makers-list">{makers.map((maker,i) => <article className={i%2?'maker-feature reverse':'maker-feature'} key={maker.id}><img src={maker.image} alt={maker.name}/><div><span>{maker.craft}</span><h2>{maker.name}</h2><p>{maker.bio}</p><small>Known for · {maker.product}</small><Link className="text-link" to="/shop">Explore their finds <ArrowRight size={15}/></Link></div></article>)}</div></div>
}

function About() {
  return <div className="about-page"><section className="about-hero"><div><span>Our little story</span><h1>Gifts should feel like someone.</h1></div></section><section className="about-copy page-width"><div><h2>We believe the best gifts carry a little piece of the giver.</h2></div><div><p>CustomNest began with a simple thought: ordinary gifts are easy to forget, but thoughtful things stay.</p><p>We bring together independent makers, meaningful details and personal stories to help you give something that feels less like a purchase and more like a memory.</p></div></section><section className="values page-width">{[['01','Thoughtful by nature','We choose objects with feeling, purpose and a story behind them.'],['02','Independent at heart','Every find supports a small maker and the care in their hands.'],['03','Personal always','Names, memories and little details make every gift uniquely theirs.']].map(([n,h,p]) => <article key={n}><span>{n}</span><h3>{h}</h3><p>{p}</p></article>)}</section></div>
}

function Contact() {
  const [sent,setSent] = useState(false)
  const { addEnquiry } = useContext(ShopContext)
  const submit = e => {e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));addEnquiry(d);setSent(true);e.currentTarget.reset()}
  return <div className="contact-page page-width"><div className="contact-heading"><span>Say hello</span><h1>We'd love to hear from you.</h1></div><div className="contact-layout"><aside><h3>Other ways to reach us</h3><p><Mail size={18}/> hello@customnest.in</p><p><Instagram size={18}/> @customnest.in</p><p>WhatsApp · +91 98765 43210</p></aside>{sent?<div className="form-confirmation"><div>✓</div><h2>Your note has been saved</h2><p>Thank you. The enquiry is stored in the local demo admin panel.</p><button className="text-button" onClick={()=>setSent(false)}>Send another message</button></div>:<form className="contact-form" onSubmit={submit}><label>Your name<input name="name" required/></label><label>Email address<input name="email" type="email" required/></label><label>What can we help with?<select name="type"><option>General enquiry</option><option>Custom gift request</option><option>Maker collaboration</option><option>Order support</option></select></label><label>Your message<textarea name="message" required/></label><button className="button dark" type="submit">Send your note</button></form>}</div></div>
}

function Admin({ products, setProducts, makers, setMakers }) {
  const [authenticated, setAuthenticated] = useStoredState('customnest-admin-auth', false)
  const [password,setPassword] = useState('')
  const [tab,setTab] = useState('products')
  const [orders] = useStoredState('customnest-orders',[])
  const [enquiries] = useStoredState('customnest-enquiries',[])
  const [editing,setEditing] = useState(null)
  const [editingMaker,setEditingMaker] = useState(null)
  const login = (event) => { event.preventDefault(); if (password === 'customnest') setAuthenticated(true); else alert('Demo password: customnest') }
  if(!authenticated) return <div className="admin-login"><form onSubmit={login}><span className="brand">CustomNest</span><h1>Admin login</h1><p>Demo password: <strong>customnest</strong></p><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/><button className="button dark" type="submit">Enter dashboard</button></form></div>
  const uploadImage = (event, setTarget) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { alert('Please choose an image file.'); return }
    if (file.size > 5 * 1024 * 1024) { alert('Please choose an image smaller than 5 MB.'); return }
    const reader = new FileReader()
    reader.onload = () => setTarget(previous => ({ ...previous, image: reader.result }))
    reader.readAsDataURL(file)
  }
  const saveMaker = event => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const maker = {...editingMaker,id:editingMaker?.id||Date.now(),name:data.name,craft:data.craft,shortBio:data.shortBio,bio:data.bio,product:data.product,image:data.image||editingMaker.image}
    setMakers(items=>editingMaker?.id?items.map(item=>item.id===editingMaker.id?maker:item):[...items,maker])
    setEditingMaker(null)
  }
  const saveProduct = e => {e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));const product={...editing,id:editing?.id||Date.now(),name:d.name,price:Number(d.price),category:d.category,feeling:d.feeling,occasion:d.occasion,description:d.description,detail:d.description,personal:d.personal==='on',image:d.image||'https://images.unsplash.com/photo-1513889962558-2ed4c1c1debc?auto=format&fit=crop&w=900&q=85'};setProducts(ps=>editing?ps.map(p=>p.id===editing.id?product:p):[...ps,product]);setEditing(null)}
  return <div className="admin-page"><aside><span className="brand">CustomNest</span><b>Admin</b><button className={tab==='products'?'active':''} onClick={()=>setTab('products')}>Products</button><button className={tab==='orders'?'active':''} onClick={()=>setTab('orders')}>Orders</button><button className={tab==='enquiries'?'active':''} onClick={()=>setTab('enquiries')}>Enquiries</button><button className={tab==='makers'?'active':''} onClick={()=>setTab('makers')}>Makers</button><Link to="/">View website</Link><button onClick={()=>setAuthenticated(false)}>Log out</button></aside><main><h1>{tab[0].toUpperCase()+tab.slice(1)}</h1>{tab==='products'&&<><button className="button dark" onClick={()=>setEditing({name:'',price:'',category:'Creative Finds',feeling:'For the quirky ones',occasion:'Just Because',description:'',personal:true,image:''})}>+ Add product</button>{editing&&<form className="admin-form" onSubmit={saveProduct}><h2>{editing.id?'Edit product':'New product'}</h2><div className="form-grid"><label>Product name<input name="name" defaultValue={editing.name} required/></label><label>Price (₹)<input name="price" type="number" defaultValue={editing.price} required/></label><label>Category<input name="category" defaultValue={editing.category}/></label><label>Image URL<input name="image" value={editing.image} onChange={e=>setEditing(current=>({...current,image:e.target.value}))}/></label><label className="wide image-upload"><span>Upload product photo</span><input type="file" accept="image/*" onChange={e=>uploadImage(e,setEditing)}/>{editing.image&&<img src={editing.image} alt="Product preview"/>}</label><label>Feeling<input name="feeling" defaultValue={editing.feeling}/></label><label>Occasion<input name="occasion" defaultValue={editing.occasion}/></label><label className="wide">Description<textarea name="description" defaultValue={editing.description}/></label><label className="wide"><input name="personal" type="checkbox" defaultChecked={editing.personal}/> Personalisation available</label></div><button className="button dark" type="submit">Save product</button><button type="button" className="text-button" onClick={()=>setEditing(null)}>Cancel</button></form>}<div className="admin-table">{products.map(p=><article key={p.id}><img src={p.image}/><div><strong>{p.name}</strong><span>{p.category}</span></div><b>{formatPrice(p.price)}</b><button onClick={()=>setEditing(p)}>Edit</button><button onClick={()=>setProducts(ps=>ps.filter(v=>v.id!==p.id))}>Delete</button></article>)}</div></>}{tab==='orders'&&<div className="admin-table">{orders.length ? orders.map(o=><article key={o.id}><div><strong>{o.id} · {o.customer}</strong><span>{o.email}</span></div><b>{formatPrice(o.total)}</b><span>{o.status}</span></article>) : <p>No orders yet.</p>}</div>}{tab==='enquiries'&&<div className="admin-table">{enquiries.length ? enquiries.map(e=><article key={e.id}><div><strong>{e.name}</strong><span>{e.email} · {e.type}</span></div><p>{e.message}</p></article>) : <p>No enquiries yet.</p>}</div>}{tab==='makers'&&<><button className="button dark" onClick={()=>setEditingMaker({name:'',craft:'',shortBio:'',bio:'',product:'',image:''})}>+ Add maker</button>{editingMaker&&<form className="admin-form" onSubmit={saveMaker}><h2>{editingMaker.id?'Edit maker':'New maker'}</h2><div className="form-grid"><label>Maker name<input name="name" defaultValue={editingMaker.name} required/></label><label>Craft<input name="craft" defaultValue={editingMaker.craft}/></label><label>Image URL<input name="image" value={editingMaker.image} onChange={e=>setEditingMaker(current=>({...current,image:e.target.value}))}/></label><label>Known for<input name="product" defaultValue={editingMaker.product}/></label><label className="wide">Short bio<input name="shortBio" defaultValue={editingMaker.shortBio}/></label><label className="wide">Full bio<textarea name="bio" defaultValue={editingMaker.bio}/></label><label className="wide image-upload"><span>Upload maker photo</span><input type="file" accept="image/*" onChange={e=>uploadImage(e,setEditingMaker)}/>{editingMaker.image&&<img src={editingMaker.image} alt="Maker preview"/>}</label></div><button className="button dark" type="submit">Save maker</button><button type="button" className="text-button" onClick={()=>setEditingMaker(null)}>Cancel</button></form>}<div className="admin-table">{makers.map(maker=><article key={maker.id}><img src={maker.image} alt=""/><div><strong>{maker.name}</strong><span>{maker.craft}</span></div><button onClick={()=>setEditingMaker(maker)}>Edit</button></article>)}</div></>}
</main></div>
}

function InfoPage({ title, type }) {
  const copy = {
    faq:['Frequently asked questions',['How long does it take to make a personalised gift?','Most personalised gifts take 3–5 working days before dispatch.','Do you deliver across India?','We plan to deliver across India. Shipping availability will be confirmed during checkout.']],
    shipping:['Shipping & Returns',['When will my gift arrive?','Dispatch and delivery estimates are confirmed before an order is completed.','Can I return a personalised item?','Made-to-personalise items may only be returned if damaged or incorrectly made.']],
    privacy:['Privacy Policy',['What data is stored?','This demo stores form entries, cart items and admin data only in your browser using local storage.','Is payment information collected?','No. This prototype does not process payments.']],
    terms:['Terms & Conditions',['About this website','CustomNest is a front-end marketplace prototype. Checkout, enquiry and admin actions demonstrate interface behaviour and are not connected to live payments or fulfilment.']]
  }[type] || [title,[]]
  return <div className="info-page page-width"><h1>{copy[0]}</h1><div className="info-copy">{copy[1].map((v,i)=>i%2===0?<h2 key={v}>{v}</h2>:<p key={v}>{v}</p>)}</div></div>
}

function App() {
  const [products,setProducts] = useStoredState('customnest-products',seedProducts)
  const [cart,setCart] = useStoredState('customnest-cart',[])
  const [orders,setOrders] = useStoredState('customnest-orders',[])
  const [enquiries,setEnquiries] = useStoredState('customnest-enquiries',[])
  const [makers,setMakers] = useStoredState('customnest-makers',seedMakers)
  const addToCart = (product,qty=1,personalisation='') => setCart(items => {
    const i = items.findIndex(v => v.id===product.id)
    if(i>=0) return items.map((v,j)=>j===i?{...v,qty:v.qty+qty,personalisation:personalisation||v.personalisation}:v)
    return [...items,{...product,qty,personalisation}]
  })
  const addOrder = order => setOrders(items => [order,...items])
  const addEnquiry = enquiry => setEnquiries(items => [{...enquiry,id:Date.now(),date:new Date().toISOString()},...items])
  const value = useMemo(()=>({cart,cartCount:cart.reduce((n,i)=>n+i.qty,0),setCart,addToCart,addOrder,addEnquiry}),[cart])
  return <ShopContext.Provider value={value}>
    <Routes>
      <Route path="*" element={<PageShell><Routes><Route path="/" element={<Home products={products} makers={makers}/>} /><Route path="/shop" element={<Shop products={products}/>} /><Route path="/product/:id" element={<ProductDetail products={products}/>} /><Route path="/box" element={<BoxBuilder/>} /><Route path="/cart" element={<Cart/>} /><Route path="/checkout" element={<Checkout/>} /><Route path="/makers" element={<Makers makers={makers}/>} /><Route path="/about" element={<About/>} /><Route path="/contact" element={<Contact/>} /><Route path="/faq" element={<InfoPage title="FAQs" type="faq"/>} /><Route path="/shipping" element={<InfoPage title="Shipping & Returns" type="shipping"/>} /><Route path="/privacy" element={<InfoPage title="Privacy" type="privacy"/>} /><Route path="/terms" element={<InfoPage title="Terms" type="terms"/>} /><Route path="*" element={<div className="page-width empty-state"><h1>That page wandered away.</h1><Link className="button dark" to="/">Go home</Link></div>} /></Routes></PageShell>} />
      <Route path="/admin" element={<Admin products={products} setProducts={setProducts} makers={makers} setMakers={setMakers}/>} />
    </Routes>
  </ShopContext.Provider>
}

export default App
