const friendName = 'Lovey Kwisha';
const yourName = 'Genee';

const birthdayMessage = `I'm really grateful to have you in my life. Thank you for being someone I can always share my random chikas with, from the most unserious things to the more serious ones. I genuinely enjoy our conversations, and I hope we get to share more stories, laughter, and memories together.

You remind me of a sunflower because of the warmth and brightness you bring to the people around you. I hope that, just like a sunflower, you continue to bloom and find your sunshine even on the difficult days.

One of the things I admire about you is your willingness to explore and try new things. I hope you never lose that adventurous side of yours. Keep exploring, discovering new places, trying new experiences, and doing the things that make you happy. There's still so much beauty in the world waiting for you to discover.

I wish you genuine happiness, peace of mind, and all the beautiful things you deserve. Sana matupad lahat ng dreams mo, even the ones you quietly keep to yourself. I hope this new chapter brings you more opportunities, meaningful experiences, and countless reasons to smile.

I'll always be rooting for you and celebrating your little and big wins. And of course, I'm always here for your chikas, rants, and random life updates.

Enjoy your special day, lovey! Keep blooming, keep exploring, and never stop being you.

Love youuu! Happy birthday again! 💚`;

const $ = id => document.getElementById(id);

$('greeting').textContent = `Happy Birthday, ${friendName}!`;
$('message').textContent = birthdayMessage;
$('sender').textContent = yourName;

const photo = $('photo');

function showPhoto() {
    if (photo.naturalWidth) {
        photo.hidden = false;
        $('fallback').hidden = true;
    }
}

photo.addEventListener('load', showPhoto);
showPhoto();

let opened = false;
let blown = false;
let ctx, timer;
let playing = false;

const notes = [
    261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
    261.63, 261.63, 293.66, 261.63, 392, 349.23,
    261.63, 261.63, 523.25, 440, 349.23, 329.63,
    293.66, 466.16, 466.16, 440, 349.23, 392, 349.23
];

const beats = [
    .5, .5, 1, 1, 1, 2,
    .5, .5, 1, 1, 1, 2,
    .5, .5, 1, 1, 1, 1, 2,
    .5, .5, 1, 1, 1, 2
];

function melody() {
    if (!playing) return;

    let t = ctx.currentTime + .05;

    notes.forEach((n, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();

        o.type = 'sine';
        o.frequency.value = n;

        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(.09, t + .03);
        g.gain.exponentialRampToValueAtTime(
            .001, t + beats[i] * .36
        );

        o.connect(g);
        g.connect(ctx.destination);

        o.start(t);
        o.stop(t + beats[i] * .38);

        t += beats[i] * .4;
    });

    timer = setTimeout(
        melody, (t - ctx.currentTime + 1) * 1000
    );
}

async function play() {
    playing = true;

    try {
        await $('song').play();
    } catch {
        if (!playing) return;

        try {
            ctx = ctx || new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

            await ctx.resume();
            melody();
        } catch {
            playing = false;
        }
    }

    $('music').textContent = playing ? '♫' : '♪';
}

function stop() {
    playing = false;
    $('song').pause();
    clearTimeout(timer);

    if (ctx) ctx.suspend();

    $('music').textContent = '♪';
}

$('music').onclick = () => playing ? stop() : play();

function decorations() {
    for (let i = 0; i < 18; i++) {
        let e = document.createElement('span');
        e.className = 'particle';

        const img = document.createElement('img');

        img.src = [
            'assets/sunflower.png',
            'assets/balloon.png',
            'assets/gift.png'
        ][i % 3];

        img.alt = '';
        e.append(img);

        e.style.width = (30 + Math.random() * 30) + 'px';
        e.style.height = e.style.width;
        e.style.left = Math.random() * 100 + '%';
        e.style.fontSize = 22 + Math.random() * 25 + 'px';
        e.style.animationDuration = 8 + Math.random() * 10 + 's';
        e.style.animationDelay = -Math.random() * 15 + 's';

        $('decor').append(e);
    }
}

$('open').onclick = () => {
    if (opened) return;

    opened = true;

    $('open').classList.add('opening');
    $('music').hidden = false;

    play();
    decorations();

    setTimeout(() => {
        $('start').hidden = true;
        $('letter').hidden = false;
        window.scrollTo(0, 0);
    }, 650);
};

$('next').onclick = () => {
    $('letter').hidden = true;
    $('wish').hidden = false;
    window.scrollTo(0, 0);
};

function blow() {
    if (blown) return;

    blown = true;

    $('cake').classList.add('blown');
    $('blow').hidden = true;
    $('final').hidden = false;

    for (let i = 0; i < 100; i++) {
        const e = document.createElement('i');

        e.className = 'confetti';
        e.style.left = Math.random() * 100 + 'vw';
        e.style.width = '7px';
        e.style.height = '12px';

        e.style.background = [
            '#729c64',
            '#e9b949',
            '#f3b6a8',
            '#fff4c8'
        ][i % 4];

        e.style.setProperty(
            '--dx', Math.random() * 160 - 80 + 'px'
        );

        e.style.animationDelay = Math.random() * .8 + 's';

        document.body.append(e);

        setTimeout(() => e.remove(), 4000);
    }
}

$('wish').onclick = blow;