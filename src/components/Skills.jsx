import SectionHeading from "./SectionHeading";

const groups = [
  {
    title: "Troubleshooting & OS",
    skills: [
      "Windows Troubleshooting",
      "Windows Installation & Reinstallation",
      "Software & Driver Installation",
      "Microsoft Office Support",
      "BIOS / UEFI",
    ],
  },
  {
    title: "Hardware & Devices",
    skills: [
      "Hardware Troubleshooting",
      "PC Assembly & Hardware Upgrade",
      "Android Device Troubleshooting",
      "Backup & Storage Migration",
    ],
  },
  {
    title: "Networking",
    skills: [
      "Router & Access Point Configuration",
      "Basic LAN Networking",
      "Windows File Sharing",
      "Basic Active Directory",
    ],
  },
  {
    title: "Tools & Remote Support",
    skills: ["AnyDesk / TeamViewer", "Command Prompt / PowerShell", "Git / GitHub"],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          title="Skills"
          id="skills-heading"
          description="Practical support skills, grouped by the work they are used for."
        />
        <div className="skills-grid">
          {groups.map((group, groupIndex) => (
            <div
              className="skill-group"
              key={group.title}
              data-reveal
              style={{ "--reveal-delay": `${groupIndex * 60}ms` }}
            >
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
