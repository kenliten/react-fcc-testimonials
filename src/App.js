import Testimonial from './components/Testimonial';
import './App.css';

function App() {
  const testimonials = [
    {
      image: 'Shawn.png',
      name: 'Shawn Wang',
      role: 'Software Engineer',
      country: 'Singapore',
      company: 'Amazon',
      description: 'It\'s scary to change careers. I only gained confidence that I could code by working through the hundreds of hours of free lessons on freeCodeCamp. Within a year I had a six-figure job as a Software Engineer. freeCodeCamp changed my life.'
    },
    {
      image: 'Sarah.png',
      country: 'Nigeria',
      name: 'Sarah Chima',
      role: 'Software Engineer',
      company: 'ChatDesk',
      description: 'freeCodeCamp was the gateway to my career as a software developer. The well-structured curriculum took my coding knowledge from a total beginner level to a very confident level. It was everything I needed to land my first dev job at an amazing company.'
    },
    {
      image: 'Emma.png',
      name: 'Emma Bostian',
      country: 'Sweden',
      role: 'Software Engineer',
      company: 'Spotify',
      description: 'I\'ve always struggled with learning JavaScript. I\'ve taken many courses but freeCodeCamp\'s course was the one which stuck. Studying JavaScript as well as data structures and algorithms on freeCodeCamp gave me the skills and confidence I needed to land my dream job as a software engineer at Spotify.'
    },
  ];

  return (
    <div className="App">
      <div className='main-container'>
        <h1>Here is what our alumni say about freeCodeCamp:</h1>
        {testimonials.map(t => <Testimonial image={t.image} name={t.name} company={t.company} role={t.role} country={t.country} description={t.description} />)}
      </div>
    </div>
  );
}

export default App;
