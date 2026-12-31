
import React, { useMemo, useState } from "react";
import { SKILLS, SKILL_TABS } from "../utils/data";
import Tabs from "../Components/Tabs";
import SkillCard from "../Components/SkillCard";
import { motion, AnimatePresence } from "framer-motion";

const TechnicalProficiency = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = useMemo(() => {
    if (activeTab === "all") return SKILLS;

    return SKILLS.filter((skill) => skill.type === activeTab);
  }, [activeTab]);

  return (
    <section
      id="skills"
      className="bg-background mt-20 py-12 block scroll-mt-20"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="lg:w-[65vw] mx-auto p-3">
          <h2 className="section-title text-center">
            Technical Proficiency
          </h2>

          <p className="text-sm text-center mt-4 leading-7 text-gray-500">
            My work brings together technology, design and problem-solving.
            From building full-stack web applications and APIs to creating
            visual identities and digital experiences, I use a range of
            technologies and tools to turn ideas into functional solutions.
          </p>
        </div>

        <div className="mt-8 mb-8">
          <Tabs
            tabList={SKILL_TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 h-fit"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                }}
              >
                <SkillCard
                  icon={
                    <skill.icon className="w-6 h-6 text-primary" />
                  }
                  skillName={skill.skill}
                  description={skill.description}
                  progress={skill.progress}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default TechnicalProficiency;
