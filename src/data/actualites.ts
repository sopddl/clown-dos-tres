// Pour ajouter une actualité : ajoutez une entrée en tête du tableau (la plus récente d'abord).
// Image : déposez-la dans src/assets/actus/ et importez-la ci-dessous.
import type { ImageMetadata } from 'astro';
import dgnair from '../assets/actus/dgnair-francois-duregne.jpg';
import cuantosCuentos from '../assets/actus/cuantos-cuentos-cuentas-mexico-2011.jpg';
import flyerClownToujours from '../assets/actus/flyer-stage-clown-toujours.jpg';

export type Actualite = {
	jour: string; // AAAA-MM-JJ, sert au tri et à Google
	date: string; // affichée telle quelle
	titre: string;
	source?: string; // média, ex. « DGN'Air »
	texte: string;
	lien?: string;
	lienLabel?: string;
	image?: ImageMetadata;
	imageAlt?: string;
	legende?: string; // affichée sous la photo (crédit, contexte)
	flyer?: ImageMetadata; // flyer proposé au téléchargement
	accroche?: string; // phrase d'accroche (encart de l'accueil)
	id?: string; // ancre de la carte (#id), utilisée par le bandeau « À la une »
	aLaUne?: { titre: string; quand: string; jusquAu: string }; // bandeau sur l'accueil jusqu'à la date AAAA-MM-JJ
	evenement?: {
		// pour Google : stage, spectacle… hors péniche
		debut: string; // AAAA-MM-JJ
		fin: string;
		lieu: string;
		adresse: string;
		ville: string;
		codePostal: string;
		prix?: string; // en euros, ex. '400'
	};
};

export const actualites: Actualite[] = [
	{
		id: 'atelier-trimestriel-clown-2027',
		jour: '2026-12-30',
		date: 'Atelier trimestriel · tous les mardis du 2 février au 27 avril 2027',
		titre: 'Atelier trimestriel de clown avec François Durègne à la Péniche Grande Fantaisie',
		source: 'Péniche Grande Fantaisie',
		accroche:
			'Une aventure personnelle et collective à la recherche de son clown, quatorze mardis durant, jusqu’à la présentation d’un numéro devant le public.',
		texte: [
			'Le clown fait rire. C’est sa nature, sa fonction, sa raison d’être — et c’est pourquoi le public, qui a toujours besoin de rire, l’adore. Provocateur, détonateur d’émotion, il se lance à corps perdu et sans filet sur scène pour partager un moment de joie avec le spectateur et toucher, magie ultime, notre âme d’enfant.',
			'Cet atelier hebdomadaire trimestriel est une invitation à une aventure à la fois personnelle et collective. Il s’adresse à toute personne, avec ou sans expérience, désireuse de s’engager dans un travail de création et de recherche du clown. Seul prérequis demandé, mais non négociable : l’engagement sur toute la période, et une bienveillance sans laquelle ce travail est tout simplement impossible.',
			'Le clown se trouve dans le plaisir d’être en scène ; sa naissance passe par le lâcher prise — confiance et générosité en sont les mots clés. Une attention particulière est portée à « l’écriture » du numéro : pour le clown, tout est toujours prétexte à faire son numéro, à tel point qu’on est en droit de se demander si c’est le numéro qui fait le clown, ou le clown qui fait le numéro. Autre spécificité : le clown est son propre dramaturge.',
			'Afin que chacune et chacun reparte avec des outils de travail concrets, l’objectif est de présenter un numéro devant le public en fin de parcours, lors d’une présentation le mercredi 28 avril 2027 à 20h. Car une fois sur scène, une seule chose compte : le jeu, le jeu et rien que le jeu — et la complicité créée avec le public.',
			'La pédagogie proposée repose sur quelques principes : le clown est un personnage fantastique né de l’univers personnel de chacun ; sa technique, spécifique, vient du masque — le clown contemporain hérite de l’arlequin et de la commedia dell’arte. Quand on donne âme et corps au clown, la technique suit intuitivement. Sa recherche est un travail pragmatique, au service d’un numéro ou d’une scène très concrète, sans rien d’analytique ni d’abstrait. Il n’y a pas de « méthode » de création du clown, mais un processus créatif qui met en jeu une dynamique entre l’acteur et un regard extérieur.',
			'Tous les mardis de 19h à 22h30, du 2 février au 27 avril 2027 (14 ateliers, présentation incluse), à la Péniche Grande Fantaisie, 3 quai de l’Oise, 75019 Paris. Pas d’atelier le mardi 16 février (date à reprogrammer). Cotisation : 360 € (120 €/mois). Groupe limité à 10 personnes.',
			'Renseignements et inscriptions : contact@clowndostres.com.',
		].join('\n\n'),
	},
	{
		id: 'stage-clown-toujours',
		jour: '2026-10-22',
		date: 'Stage · week-ends des 14-15 et 21-22 novembre 2026',
		titre: 'Stage « Clown toujours » avec François Durègne au Théâtre de l’Opprimé',
		source: 'Théâtre de l’Opprimé, Paris 12e',
		accroche: 'Pourquoi chercher son clown s’il est déjà là ? De nous à lui, il n’y a qu’un pas.',
		texte: [
			'Pourquoi chercher son clown s’il est déjà là ? De nous à lui, il n’y a qu’un pas. Nous emprunterons ensemble le plus court chemin pour s’épanouir sur scène avec un nez rouge. À partir de jeux, d’exercices scéniques et d’improvisations, un voyage personnel et collectif pour laisser naître puis développer le clown.',
			'Objectifs : entrer dans une recherche de clown, appréhender les techniques de base du clown, apprendre à créer un clown. Aucun prérequis : le stage est ouvert à toutes et à tous.',
			'Deux week-ends, les 14-15 et 21-22 novembre 2026, de 9h à 15h (20 heures de stage sur 4 jours), au Théâtre de l’Opprimé, 78-80 rue du Charolais, Paris 12e.',
			'Tarifs : 400 € TTC en individuel ; 300 € en tarif réduit (étudiants, demandeurs d’emploi, intermittents) ; 1 080 € en formation professionnelle (AFDAS, France Travail, employeur ; hors CPF). Paiement en 2 fois possible. Le théâtre est un organisme de formation certifié Qualiopi.',
			'Renseignements et inscriptions : 01 43 45 45 74, forum@theatredelopprime.com.',
		].join('\n\n'),
		lien: 'https://www.theatredelopprime.com/stages-invites-26-27/clown-toujours',
		lienLabel: 'Infos et inscription',
		image: cuantosCuentos,
		imageAlt: 'Une clown au nez rouge et au casque à ressorts, dans « Cuántos Cuentos Cuentas », mis en scène par François Durègne à Mexico en 2011',
		legende: '« Cuántos Cuentos Cuentas », mise en scène et dramaturgie François Durègne – Mexico, 2011',
		flyer: flyerClownToujours,
		evenement: {
			debut: '2026-11-14',
			fin: '2026-11-22',
			lieu: 'Théâtre de l’Opprimé',
			adresse: '78-80 rue du Charolais',
			ville: 'Paris',
			codePostal: '75012',
			prix: '400',
		},
	},
	{
		jour: '2026-10-08',
		date: 'Jeudi 8 octobre 2026',
		titre: 'François Durègne invité des « Charognards de l’info » sur DGN’Air',
		source: 'DGN’Air (webradio)',
		texte:
			'Emeric Degui et San Drap recevaient François Durègne, acteur, clown, metteur en scène et dramaturge, en direct dans leur émission « Les charognards de l’info ». Au programme : la toute première Scène ouverte Clown du collectif Clown, dos, tres, le 14 octobre sur la Péniche Grande Fantaisie.',
		lien: 'https://www.facebook.com/DGNAiir/posts/1789538569839498/',
		lienLabel: 'Voir l’émission sur Facebook',
		image: dgnair,
		imageAlt: 'Visuel de l’émission : François Durègne en veste noire, et en clown au nez rouge',
	},
];
