import Img from "../image/img";
import { useTranslation } from "react-i18next";

export type Project = {
    title: string;
    description: string;
    image: string;
    tags: string[];
    role: string;
    result: string;
    year: string;
    githubLink?: string;
    liveLink: string;
};

const ProjectsData = (): Project[] => {
    const { t } = useTranslation();

    return [
        {
            title: t("projects.socialMediaApp.title"),
            description: t("projects.socialMediaApp.description"),
            image: `${Img.fan}`,
            tags: ["React", "Node.js", "WebSocket"],
            role: t("projects.socialMediaApp.role"),
            result: t("projects.socialMediaApp.result"),
            year: "2024",
            githubLink: "",
            liveLink: "https://www.fanbusy.com/",
        },
        {
            title: t("projects.collaborativeAIPlatform.title"),
            description: t("projects.collaborativeAIPlatform.description"),
            image: `${Img.f}`,
            tags: ["React", "IA", "Real-time"],
            role: t("projects.collaborativeAIPlatform.role"),
            result: t("projects.collaborativeAIPlatform.result"),
            year: "2024",
            githubLink: "",
            liveLink: "https://www.famla.ai/",
        },
        {
            title: t("projects.donationSite.title"),
            description: t("projects.donationSite.description"),
            image: `${Img.donationdesktop}`,
            tags: ["React", "Paiement", "Vite"],
            role: t("projects.donationSite.role"),
            result: t("projects.donationSite.result"),
            year: "2024",
            githubLink: "",
            liveLink: "https://www.fondationamalia.org/",
        },
        {
            title: t("projects.chatSystem.title"),
            description: t("projects.chatSystem.description"),
            tags: ["React", "WebSocket", "Médias"],
            image: `${Img.fanbusytchat}`,
            role: t("projects.chatSystem.role"),
            result: t("projects.chatSystem.result"),
            year: "2024",
            githubLink: "",
            liveLink: "https://www.fanbusy.com/",
        },
        {
            title: t("projects.landingPageDating.title"),
            description: t("projects.landingPageDating.description"),
            image: `${Img.valentine}`,
            tags: ["React", "Tailwind", "Vite"],
            role: t("projects.landingPageDating.role"),
            result: t("projects.landingPageDating.result"),
            year: "2024",
            githubLink: "",
            liveLink: "https://theprojectvalentine.com",
        },
        {
            title: t("projects.dynamicMappingGenerator.title"),
            description: t("projects.dynamicMappingGenerator.description"),
            image: `${Img.famla_d}`,
            tags: ["D3.js", "DataViz", "React"],
            role: t("projects.dynamicMappingGenerator.role"),
            result: t("projects.dynamicMappingGenerator.result"),
            year: "2024",
            githubLink: "",
            liveLink: "https://www.famla.ai/",
        },
    ];
};

export default ProjectsData;
