// Pre-built demo audit results for showcase purposes
// These simulate real WCAG accessibility issues found on typical websites

export const demoSites = [
  {
    name: 'E-Commerce Store',
    url: 'demo-ecommerce.com',
    html: `<!DOCTYPE html>
<html>
<head><title>Shop</title></head>
<body>
  <div style="background: #ffffff;">
    <img src="logo.png">
    <img src="banner.jpg">
    <div onclick="navigate()">Home</div>
    <div onclick="navigate()">Products</div>
    <div onclick="navigate()">Cart</div>
  </div>
  <div>
    <h1>Summer Sale</h1>
    <h3>Best Deals</h3>
    <div>
      <img src="product1.jpg">
      <p style="color: #aaaaaa; background: #ffffff;">Product Name</p>
      <p style="color: #cccccc; background: #ffffff;">$29.99</p>
      <div onclick="addToCart()" style="background: red; color: white; padding: 10px;">Add to Cart</div>
    </div>
    <div>
      <img src="product2.jpg">
      <p style="color: #bbbbbb; background: #ffffff;">Another Product</p>
      <div onclick="addToCart()" style="background: red; color: white; padding: 10px;">Buy Now</div>
    </div>
    <form>
      <input type="text" placeholder="Search products...">
      <input type="email">
      <select>
        <option value="">Choose size</option>
        <option value="s">Small</option>
      </select>
      <div onclick="submit()" style="background: blue; color: white;">Submit</div>
    </form>
    <marquee>Free shipping on orders over $50!</marquee>
  </div>
</body>
</html>`,
  },
  {
    name: 'Company Blog',
    url: 'demo-blog.com',
    html: `<!DOCTYPE html>
<html>
<head><title>Blog</title></head>
<body>
  <header>
    <div onclick="goHome()">Blog Name</div>
    <nav>
      <div onclick="navigate()">Articles</div>
      <div onclick="navigate()">About</div>
      <div onclick="navigate()">Contact</div>
    </nav>
  </header>
  <main>
    <h1>Latest Posts</h1>
    <article>
      <img src="post-image-1.jpg">
      <h1>How to Build Better Products</h1>
      <p style="color: #999999; background: #ffffff;">Posted on March 1, 2026</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. This is a great article about building products that users love.</p>
      <a href="#">Read more</a>
    </article>
    <article>
      <img src="post-image-2.jpg">
      <h3>Design Principles for 2026</h3>
      <p style="color: #aaaaaa; background: #ffffff;">Posted on Feb 28, 2026</p>
      <p style="font-size: 10px;">This article explores the latest design trends and principles that are shaping the industry.</p>
      <a href="#">Read more</a>
    </article>
    <article>
      <img src="post-image-3.jpg">
      <h3>Data-Driven Decision Making</h3>
      <p>A comprehensive guide to using data for better business decisions.</p>
      <a href="#" style="color: #cccccc; background: #ffffff;">Read more</a>
    </article>
  </main>
  <footer>
    <p style="font-size: 9px; color: #bbbbbb; background: #ffffff;">&copy; 2026 Blog. All rights reserved.</p>
  </footer>
</body>
</html>`,
  },
  {
    name: 'Portfolio Site',
    url: 'demo-portfolio.com',
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>John Doe - Portfolio</title>
</head>
<body>
  <header>
    <nav role="navigation" aria-label="Main navigation">
      <a href="#about">About</a>
      <a href="#work">Work</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main>
    <section id="about">
      <h1>John Doe</h1>
      <h2>Full Stack Developer</h2>
      <p>I build accessible, performant web applications.</p>
      <img src="profile.jpg" alt="John Doe, Full Stack Developer">
    </section>
    <section id="work">
      <h2>My Work</h2>
      <div>
        <h3>Project Alpha</h3>
        <p>A web application built with React and Node.js.</p>
        <a href="https://example.com" target="_blank" rel="noopener noreferrer">View Project</a>
      </div>
      <div>
        <h3>Project Beta</h3>
        <p>Mobile-first dashboard for data analytics.</p>
        <a href="https://example.com" target="_blank" rel="noopener noreferrer">View Project</a>
      </div>
    </section>
    <section id="contact">
      <h2>Contact</h2>
      <form>
        <label for="name">Name</label>
        <input type="text" id="name" name="name" required>
        <label for="email">Email</label>
        <input type="email" id="email" name="email" required>
        <label for="message">Message</label>
        <textarea id="message" name="message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 John Doe. Built with accessibility in mind.</p>
  </footer>
</body>
</html>`,
  },
];
