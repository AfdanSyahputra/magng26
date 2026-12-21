export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: any;
}

export const GDS_TEAM: TeamMember[] = [
  { 
    id: '1', 
    name: 'Adi Sumarno S.I.Kom', 
    role: 'Direktur Utama',
    image: require('../../assets/team/Adi_Sumarno.jpg')
  },
  { 
    id: '2', 
    name: 'Tengku Muhammad Syukransyah S.T', 
    role: 'Direktur',
    image: require('../../assets/team/Tengku_Muhammad_Syukransyah.jpg')
  },
  { 
    id: '3', 
    name: 'Dwiki Oktavian S.Kom', 
    role: 'Manager Infrastruktur, Manager NOC, Kepala Teknisi',
    image: require('../../assets/team/Dwiki_Oktavian.jpg')
  },
  { 
    id: '4', 
    name: 'Khoirul Hayati A.Md', 
    role: 'Finance',
    image: require('../../assets/team/Khoirul_Hayati.jpg')
  },
  { 
    id: '5', 
    name: 'Suci Widia Putri', 
    role: 'Finance',
    image: require('../../assets/team/Suci_Widia_Putri.jpg')
  },
  { 
    id: '6', 
    name: 'Jimmy Adrian', 
    role: 'Teknisi',
    image: require('../../assets/team/Jimmy_Adrian.jpg')
  },
  { 
    id: '7', 
    name: 'Randi Hermawan', 
    role: 'Teknisi',
    image: require('../../assets/team/Randi_Hermawan.jpg')
  },
  { 
    id: '8', 
    name: 'Ahmad Zihkri', 
    role: 'Teknisi',
    image: require('../../assets/team/Ahmad_Zihkri.jpg')
  },
  { 
    id: '9', 
    name: 'Rega Pratama', 
    role: 'Teknisi',
    image: require('../../assets/team/Rega_Pratama.jpg')
  },
];