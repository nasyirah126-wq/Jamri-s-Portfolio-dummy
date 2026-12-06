const music = document.getElementById("backgroundMusic");

if (music) {

    const savedTime = sessionStorage.getItem("musicTime");
    const wasPlaying = sessionStorage.getItem("musicPlaying");

    function restoreMusic() {

        // Restore the previous music position
        if (savedTime !== null) {
            music.currentTime = Number(savedTime);
        }

        // Try to continue playing
        if (wasPlaying === "true") {
            music.play().catch(function () {
                console.log("Browser blocked automatic playback.");
            });
        }
    }

    // Wait until the audio is ready
    if (music.readyState >= 1) {
        restoreMusic();
    } else {
        music.addEventListener("loadedmetadata", restoreMusic, {
            once: true
        });
    }

    // Save music position before leaving the page
    window.addEventListener("pagehide", function () {
        sessionStorage.setItem("musicTime", music.currentTime);
    });

    // Save playback status when the user interacts
    // with the visible player on the homepage
    if (music.hasAttribute("controls")) {

        music.addEventListener("play", function () {
            sessionStorage.setItem("musicPlaying", "true");
        });

        music.addEventListener("pause", function () {
            sessionStorage.setItem("musicPlaying", "false");
        });

    }

}
