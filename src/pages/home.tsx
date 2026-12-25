import MeIcon from "@assets/MeIcon.svg?react";
import { LinkButton } from "@components/Button";
import { Card } from "@components/Card";
import { IconRenderer } from "@components/IconRenderer";
import { Page } from "@components/Page";

export function HomePage() {
    return (
        <Page heading="About Me">
            <Card className="max-w-lg flex flex-col gap-2">
                <div className="flex flex-row gap-5 items-center">
                    <IconRenderer
                        className="hover:animate-[spin_5s_linear_infinite] w-full h-auto aspect-square rounded-full"
                        IconComponent={MeIcon}
                    />
                    <p>
                        I am <span className="font-bold">tralwdwd</span>, a
                        hobbyist developer who has been fascinated by the world
                        of technology and software development from a young age.
                        I have experience in many languages, including{" "}
                        <span className="font-semibold">
                            Typescript, JavaScript, Python, Kotlin, Dart, C and
                            Rust.
                        </span>{" "}
                        My interests are reverse engineering and client modding.
                    </p>
                </div>
                <LinkButton to="/projects" fullWidth>
                    Explore My Projects
                </LinkButton>
            </Card>
        </Page>
    );
}
