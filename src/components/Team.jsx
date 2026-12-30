import React from 'react';
import Section from './Section';
import israelImg from '../assets/israel.jpg';
import noahImg from '../assets/noah.jpg';

const team = [
  {
    name: 'Israel Bain',
    role: 'Founder',
    image: israelImg,
    bio: 'Israel builds the compilation system and runs each project.',
    school: 'Computer science, Dalhousie University.',
  },
  {
    name: 'Noah Bain',
    role: 'Technical Advisor, EIT',
    image: noahImg,
    bio: 'Noah advises on mining industry fit and operations. An EIT in mechanical engineering, working across owner\'s teams for junior miners in early stage project engineering, technical advisory, materials handling and logistics, he brings ground level judgment on what makes a target drillable, permittable and economically viable.',
  },
];

const Team = () => (
  <Section id="team" title="Who you work with">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
      {team.map(({ name, role, image, bio, school }) => (
        <div key={name}>
          <img src={image} alt={name} className="w-40 h-40 object-cover mb-4" loading="lazy" />
          <h3 className="font-sans font-semibold text-lg text-ink">{name}</h3>
          <p className="text-sm text-text-muted mb-3">{role}</p>
          <p className="text-[0.95rem]">{bio}</p>
          {school && <p className="text-[0.95rem]">{school}</p>}
        </div>
      ))}
    </div>
  </Section>
);

export default Team;
