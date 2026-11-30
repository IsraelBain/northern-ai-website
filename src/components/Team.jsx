import React from 'react';
import { motion } from 'framer-motion';
import israelImg from '../assets/israel.png';
import noahImg from '../assets/noah.png';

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
    bio: 'Noah advises on mining industry fit and operations. A mechanical engineer working across owner\'s teams for junior miners in early stage project engineering, technical advisory, materials handling and logistics, he brings ground level judgment on what makes a target drillable, permittable and economically viable.',
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const card = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const Team = () => {
  return (
    <section id="team" className="bg-tan-pale py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-2xl md:text-3xl font-serif mb-12 text-center"
        >
          Who you work with
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl mx-auto"
        >
          {team.map((member) => (
            <motion.div key={member.name} variants={card} className="text-center flex flex-col items-center">
              <div className="w-40 h-40 mb-5 rounded overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-semibold text-ink font-sans mb-0.5">
                {member.name}
              </h3>
              <p className="text-text-muted text-sm font-medium mb-3">
                {member.role}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
                {member.bio}
              </p>
              {member.school && (
                <p className="text-xs text-text-muted mt-1">{member.school}</p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
