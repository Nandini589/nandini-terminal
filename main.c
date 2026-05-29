#include <stdio.h>
#include <string.h>

void bootSystem() {

    printf("Initializing NANDINI OS...\n");
    printf("Loading secure modules...\n");
    printf("Connecting terminal...\n");
    printf("Checking system integrity...\n");
    printf("Access Granted ✔\n\n");
}

void showHelp() {

    printf("Available Commands:\n");
    printf("-------------------\n");
    printf("help      -> Show commands\n");
    printf("about     -> About developer\n");
    printf("skills    -> Show skills\n");
    printf("projects  -> Show projects\n");
    printf("system    -> Show system status\n");
    printf("exit      -> Exit terminal\n\n");
}

void aboutMe() {

    printf("Nandini - Creative Frontend & C Developer\n");
    printf("Focused on futuristic UI systems.\n\n");
}

void showSkills() {

    printf("Skills:\n");
    printf("-------\n");
    printf("C Programming\n");
    printf("HTML / CSS\n");
    printf("JavaScript\n");
    printf("GitHub\n");
    printf("Vercel Deployment\n\n");
}

void showProjects() {

    printf("Projects:\n");
    printf("---------\n");
    printf("NANDINI Terminal\n");
    printf("Cyber UI Concepts\n");
    printf("Interactive Portfolio System\n\n");
}

void systemStatus() {

    printf("SYSTEM STATUS\n");
    printf("-------------\n");
    printf("STATUS    : ONLINE\n");
    printf("SECURITY  : ACTIVE\n");
    printf("VERSION   : 1.0.0\n");
    printf("MEMORY    : STABLE\n\n");
}

int main() {

    char command[100];

    bootSystem();

    printf("Welcome to Nandini Terminal\n");
    printf("Type 'help' to see commands.\n\n");

    while(1) {

        printf(">> ");
        scanf("%s", command);

        if(strcmp(command, "help") == 0) {

            showHelp();
        }

        else if(strcmp(command, "about") == 0) {

            aboutMe();
        }

        else if(strcmp(command, "skills") == 0) {

            showSkills();
        }

        else if(strcmp(command, "projects") == 0) {

            showProjects();
        }

        else if(strcmp(command, "system") == 0) {

            systemStatus();
        }

        else if(strcmp(command, "exit") == 0) {

            printf("Disconnecting terminal...\n");
            printf("Session Ended.\n");
            break;
        }

        else {

            printf("Command not found.\n\n");
        }
    }

    return 0;
}