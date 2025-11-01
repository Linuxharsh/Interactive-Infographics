const context = document.getElementById('usagechart').getContext('2d');

console.log('Canvas context obtained:', context);

const usagechart = new Chart(context,{
  type:'bar',
  data:{ 
    labels: ['Asia', 'Europe', 'Africa', 'North America', 'South America', 'Australia'],
    datasets:[{
      label: 'Internet Users (%)',
      data: [65,85,30,78,70,60], // Added data for Australia
      backgroundColor:['#0078d7', '#00bcf2', '#ffb900', '#107c10', '#e81123', '#d13438'], // Fixed capitalization and added color
      borderRadius: 5
    }]
  },
  options:{
    responsive: true,
    plugins:{
      tooltip:{
        callbacks:{
          label:function(context){
            return `${context.label}: ${context.parsed.y}% of population`;
          }
        }
      },
      legend:{
        display: false
      },
      title:{
        display:true,
        text:'Internet Usage by Continent (2024)',
        font:{
          size:18
      }
    }
  },
  scales: {
    y:{
      beginAtZero: true,
      max: 100,
      title:{
        display: true,
        text:'percentage of population',
      }
    }
  }
}
});

console.log('Chart created successfully:', usagechart);