


    const products = [
    {
        id:100,
        img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSfISgDTYHYQZZB6hrhBsGSK61zxga1MMTUh7Rwxo13CMZ5go9RJUW2nHA0pRWaU9v0-8HdFAocCkyYcVkSnUl58yPU8k-SENHl7IpqOR-9qSLpgMzXGOBPO7Y" ,
        name:"Apple iPhone 17 Pro Max",
        price:229900,
        discription: 'iPhone 17 Pro Max 2 TB: 17.42 cm (6.9″) Display with Promotion, A19 Pro Chip, Best Battery Life in Any iPhone Ever, Pro Fusion Camera System, Center Stage Front Camera; Cosmic Orange'
    },
    {
        id:101,img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQgkGmGgZZY_VAefWgLkqDTJrGidd3oD57qvoLgEvmhrhS-ZfmcKICHLiaMxCzXR5o3MOqwW7ImqfSr3Q7m6rVq6aOJ4iRMSBno793TMwMxp9ls29XjKDqFB6k',
        name:'ASUS Zenbook 14',
        price:114990 ,
        discription:'ASUS Zenbook 14, Smartchoice,AMD Ryzen AI 5 340, AI PC(AMD Radeon Graphics/16GB RAM/512GB SSD/3K OLED/14/120Hz/Windows 11/M365 Basic (1Year)*/Office Home 2024/Jade Black/1.2 Kg) UM3406KA-PP240WS'
    },
    {
        id:102,
        img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRxnus36Ux6AoQAo9QCaCNdZRHhEUYNSBznan4JiFbpZsYHPwZlDVnXf7sDUncPlm5obDA1DQA3gvGfJFlbNqIMfTbeJgv4kyxB2aAdcyySwTlS5c3ed7jmoVs',
        name:'Lenovo Yoga Slim 7',
        price:109990,
        discription:'Lenovo Yoga Slim 7, Intel Core Ultra 5 125H, 16GB RAM, 512GB SSD, AI PC, WUXGA-OLED, 14"/35.5cm, Windows 11, Microsoft 365 Basic + Office 2024, Grey, 1.39Kg, 83CV00DFIN, AI Powered Laptop'
    },
    {
        id:103,
        img:'https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w:450/samsung/494582377/0/0K4o8XWRbe-Vy6P8314Be6-SamsungFold7-494582377-i-1-1200Wx1200H.jpeg',
        name:'Samsung Galaxy Z Fold7 5G',
        price:186999,
        discription:'Samsung Galaxy Z Fold4 5G (Graygreen, 12GB RAM, 256GB Storage) with No Cost EMI/Additional Exchange Offers'
    },
    {
        id:104,
        img:'https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w:450/vivo/494742310/0/Q9fklPl7xz-pRy58dNSAl-VivoX300-MP-494742310-i-1.jpg',
        name:'Vivo X300 5G',
        price:75998,
        discription:'Laser AF, Autofocus (selfie camera), PDAF (periscope telephoto)'
    },
    {
        id:105,
        img:'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/313266_0_z6cyc2.png?tr=w-360',
        name:'ASUS Zenbook',
        price:104990,
        discription:'ASUS Zenbook 14, Smartchoice,AMD Ryzen AI 5 340, AI PC(AMD Radeon Graphics/16GB RAM/512GB SSD/3K OLED/14/120Hz/Windows 11/M365 Basic (1Year)*/Office Home 2024/Jade Black/1.2 Kg) UM3406KA-PP240WS'
    },
    {
       id:106,
       img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSnbzncqWW-QKX88R2K8kEFHxXn8tlxEeSE_9_uOkxrYs0sySpee9SACtkIUNva4nmApKMyjEQ4jNkKxbaL1DPYbtYB9D45',
       name:'Lenovo LOQ 13th Gen Gaming Laptop',
       price:109998,
       discription:'Lenovo LOQ, 13th Gen Intel Core i7 13700HX, RTX 5050-8GB, 16GB RAM, 1TB SSD, FHD, 15.6"/39.6cm, 144Hz, Windows 11, Office 2024, Grey, 2.4Kg, 440 AI Tops, 3 Mon. Game Pass, 83JE00U7IN, AI Gaming Laptop' 
    },
    {
        id:107,
        img:'https://m.media-amazon.com/images/I/616ZzloUDIL._SX569_.jpg',
        name:'Oneplus Nord 5 5g',
        price:33999,
        discription:'OnePlus Nord 5 | Snapdragon 8s Gen 3 | Stable 144FPS Gaming | Dual 50MP Flagship Camera | Powered by OnePlus AI | 256GB 8GB | Phantom Grey'
    },
    {
         id:108,
         img:'https://reshmihappyhome.com/wp-content/uploads/2025/12/81zdgqyLRWL._SX679_300.jpg',
         name:'Lenovo LOQ 12th Gen Gaming Laptop',
         price:59999,
         discription:'Lenovo LOQ Intel Core i5 12th Gen 12450HX - (12 GB/512 GB SSD/Windows 11 Home/4 GB Graphics/NVIDIA GeForce RTX 2050) LOQ 15IAX9 Gaming Laptop (15.6 Inch, Luna Grey, 2.38 kg)'
    },
    {
        id:109,
        img:'https://www.jiomart.com/images/product/original/494493902/samsung-galaxy-s25-5g-256-gb-12-gb-ram-mint-mobile-phone-digital-o494493902-p610984537-0-202511252051.jpeg',
        name:'Samsung Galaxy S25 5G',
        price:74999,
        discription:'Samsung Galaxy S25 5G Smartphone with Galaxy AI (Silver Shadow, 12GB RAM, 256GB Storage), Snapdragon 8 Elite, 50 MP Camera with ProVisual Engine and 4000mAh Battery'
    },
    {
        id:110,
        img:'https://m.media-amazon.com/images/I/61pGi-72gaL.jpg',
        name:'Lenovo IdeaPad Slim 3i 13th Gen Laptop',
        price:69990,
        discription:'Lenovo IdeaPad Slim 3 13th Gen Intel Core i3 15.6 inch (39.6cm) FHD Laptop (8GB/512GB SSD/Windows 11/Office 2021/Alexa Built-in/1Yr ADP Free/3 Month Game Pass/Arctic Grey/1.62Kg), 82X70033IN'
    },

    {
       id:111,
       img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQCLijE1YEA5TK6lMThXjMPGYcBDCCPD3OBiw-0X7ra7GyeOZ1Uxlg1O6VzPywHisg8fnBEbjt8TS-LQVsJsJXp1BI0RM9o',
       name:'Asus Vivobook 15 Laptop',
       price:46273,
       discription:'Primebook 2 Max 2025 (New Launch) | 8GB RAM, 256GB UFS Storage | 15.6-Inch Full HD IPS Display | 12hrs Battery | MediaTek Helio G99 | Android 15 (PrimeOS 3.0) | Backlit Keyboard | in-Built AI (Gray)' 
    },
    {
        id:112,
        img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ8RoXVeyiPlDFIuu0JeZ_aPs_AIVRzD09UH-PZWvIjVKbUADEm_BnTmhKHDTu6arwBVzcMv98s8cmFqvPVkUG2-DgLQA6L',
        name:'Apple iPhone 14 | A15 Bionic chip ',
        price:54900,
        discription:'iPhone 14 Plus 128 GB: 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life. Works with AirPods; Black'
    },
    {
        id:113,
        img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcThQfxMZ5mljG4MUzyG8LEhhliV7iLPzIFdBCDp8MqO3tY6KQrogCcUA3Piyf9Bf-83VcjcrXaeGShgYyabq6SrrU4G6oYAKQ',
        name:'Oppo F27 Pro+ 5G tarry Purple 64GB',
        price:25999,
        discription:'Test Oppo F27 Pro+ 5G (Midnight Navy, 8GB RAM, 128GB Storage) Without Offer'
    },
    {
        id:114,
        img:'https://in-media.apjonlinecdn.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/c/0/c08510542_1_5_1.png',
        name:'HP 15-fd0682TU Laptop (Intel Core 5-120U/Silver)',
        price:65999,
        discription:'HP 15, Intel Core Ultra 5 125H (24GB DDR5, 1TB SSD), Micro-Edge, Anti-Glare, FHD, 15/39.6cm, Win11, M365* Office24, Silver, 1.65kg, FD1458TU, FHD Camera, Backlit, Touch Laptop'
    },
    {
        id:115,
        img:'https://sell.gameloot.in/wp-content/uploads/sites/4/2025/06/Dell-Laptop-31.jpg',
        name:'Sell Dell Inspiron 3520 (Intel Core i3 12th Gen CPU) Laptop',
        price:24690,
        discription:'Primebook 2 Max 2025 (New Launch) | 8GB RAM, 256GB UFS Storage | 15.6-Inch Full HD IPS Display | 12hrs Battery | MediaTek Helio G99 | Android 15 (PrimeOS 3.0) | Backlit Keyboard | in-Built AI (Gray)'
    },
    {
        id:116,
        img:'https://sell.gameloot.in/wp-content/uploads/sites/4/2024/09/OPPO-A3-Pro-5G.jpg',
        name:'Oppo 5G 6GB RAM, 128GB Storage (Any Color)',
        price:19299,
        discription:'Oppo A6 5G (Ice White, 6GB RAM,128GB Storage) with No Cost EMI/Additional Exchange Offers'
    },

    {
        id:117,
        img:'https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w:450/google/494494548/0/Sayhdmah9v-_T-Ys4W44b-Google-Pixel-9A-494494548-i-1-1200Wx1200H.jpeg',
        name:'Google Pixel 9a 5G  (Porcelain, 256 GB) (8 GB RAM)',
        price:40837,
        discription:'Google Pixel 9a 5G (Porcelain, 8GB RAM, 256GB Storage)'
    },
    {
        id:118,
        img:'https://www.ysvara.com/cdn/shop/files/JioBook-11-Inch-Blue-4G-LTE-Laptop-MT8788-Octa-Core-4GB-RAM-64GB-eMMC-Lifetime-Office-Android-price-under-20000-41810876072209.jpg?v=1768712597&width=823',
        name:'JioBook 11 2023 Android 4G Laptop  (11.6 inch, 990 grams)',
        price:12999,
        discription:'JioBook 11 with Lifetime Office | Android 4G Laptop Mediatek 8788 (JioOS) | Octa-core | 4GB RAM | 64 eMMC Storage | Thin and Light Laptop (11.6 inch, 990 Grams) | Dual Band WiFi + SIM | Blue'
    },
    {
        id:119,
        img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQd2v4yCQkCMfjhOx0785apH-_8O6wvqBYD3U8DRUxBa4VziwuKLO8Ts_aQq92_H-PjjR0KS9loe6GV5zL87mKm8WcNA5m0',
        name:'Samsung Galaxy F05 64GB Twilight Blue color',
        price:6499,
        discription:'Samsung Galaxy F05 (Twilight Blue, 64 GB) (4 GB RAM)'
    },
    {
        id:120,
         img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTnW90iRhQc6VZTggfKqzkeoaj4potuFfAFQoqpyZDQqBeFlmawsCmYiUGFdeQLFnFU63n81QIGxwwNhoAU6KkNmZct7LYtiMoQjlg7YXLqjzR5KRcHYcPCQg',
         name:'realme P4X Smartphone',
         price:15898,
         discription:'realme P4X Smartphone 6.72 inch 144Hz Display 7000mAh Titan Bettery 45W Fast Charge 6GB RAM 128GB ROM Dimensity 7400 Ultra 5G Chipset IP64 Waterproof Dual SIM (Matte Sliver)'
    },
    {
        id:121, 
        img:'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSZo52um21Mi6oVgeFQaJCmYPh0C4NRAijWrLwQPFVVdVgPRWmoKekKZ5iGDph9lro0CnEGjVNTsX6TW2nrwhV8cV6K4h8B2YtTEJmJoIfSXAV7pS9GihJc2A',
        name:'Vivo V60',
        price:36999,
        discription:'Vivo V60 5G (Mist Gray, 8GB RAM, 128GB Storage) with No Cost EMI/Additional Exchange Offers'
    },
    {
        id:122,
         img:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRYVPIlnqTKEwrUFhROpKPVv_OIOt8akjNJgieRDnIO0Mw5SkBc0Lbm6GQ8Tii-pWZcXSRSGlw5Sbozn0kxjfHlILeSsvDbYuYs9nu_bf7AedtgiPQK6yuENR3j',
         name:'iPhone 17 Pro',
         price:'1,32,500',
         discription:'iPhone 17 Pro 1 TB: 15.93 cm (6.3″) Display with Promotion up to 120Hz, A19 Pro Chip, Breakthrough Battery Life, Pro Fusion Camera System with Center Stage Front Camera; Cosmic Orange'
    },
    {
        id:123,
         img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR4P22Mi2O3-977AM_zUEOiqZtShqD5RhPdGIbjbXr1oKUzflPNDbl2Vvuks_RZJh-1iCOeRRWMy__7T9yvbbjdnZe5jSwU8-LFw4zV9lOMPqoR3jfxjTVmqw',
         name:'Motorola Edge 60 Pro',
         price:31999,
         discription:'Motorola Edge 60 Pro 5G (Pantone Shadow, 8GB RAM, 256GB Storage)'
    },
    {
        id:124, 
        img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcShmOmZdpc1KCmOsaGEAaLj3tLUx_vR5qkNYCs5dngH8hCU3LS_vRrq0_jPMTlbGB-9OtCV82Wb8vcT5ShHgI2gUcDxchZoY3QyjknZTs8XdiFxdzsa3KMWGQ',
        name:'Oppo K13x 5G',
        price:13998,
        discription:'OPPO K13x 5G 6000mAh and 45W SUPERVOOC Charger & AI (Midnight Violet, 128 GB) (8 GB RAM)'

    },
    {
        id:125, 
        img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRBmnY17oqgPT9smm5wpqFFbAqGRJZplUG1cYamIO5yZ4dc8beB7zSYCN3H-K6W0dHwM-SFt_pr2DDrhb5p9FQVVrUMlBTOAPh5Xoj67G0n2NoEh1AoCkvw8Q',
        name:'Redmi Note 14 SE 5G',
        price:16499,
        discription:'REDMI 15 5G Frosted White 6GB + 128GB | Segments Largest 7000mAhA Battery | Segments Largest Display 17.53cm(6.9) Up to 144Hz | Snapdragon 6s Gen 3 | 18W Reverse Charging | 50MP AI Dual Camera'

    },
    {
        id:126,
         img:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQTnZU8cWFpMgEzOu4-gukKEBuFun5B2Bz0tSkrm2FFKOJZVWZU5n0Ix7714NGsr3_fk9kayoN0SS1MZPlaO7AN8Ve3wi9wBhhB1SqQ3fL40OA4YmOghgEG',
         name:'Vivo T4 Lite 5G',
         price:12999,
         discription:'vivo T4 Lite 5G Charger in The Box Prism Blue 64 GB 4 GB RAM'
    },
    {
        id:127, 
        img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQFjyz-fQFFwgR_RfU9e-Gsr3XGRVFX1mXHPtq9fjYg-tETwD_KopR-BRtB3hF1O2EPxeu8od3Tw62YKMqF09Odp6msCAwc5g',
        name:'Realme Narzo 80 Lite 5G',
        price:12878,
        discription:'realme NARZO 90x 5G (Nitro Blue,6GB+128GB) | 7000mAh + 60W Biggest Battery & Fastest Charging in The Segment* | 144Hz Bright Display | Sony 50MP AI Rear Camera | AI Assist | 400% Ultra Boom Speaker'
    }


 ]
 

export default products