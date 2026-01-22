'use server';

export async function sendMessage(prevState, data) {
  const name = data.get('name');
  const email = data.get('email');
  const message = data.get('message');
  const phone = data.get('phone');
  const requirement = data.get('requirement');
  const payload = { name, email, message, phone, requirement };

  // VALIDATION LOGIC HERE IF NEEDED

  try {
    const formData = new FormData();
    for (const [key, value] of Object.entries(payload)) {
      formData.append(key, value);
    }
    formData.append('access_key', process.env.WEB3FORMS_ACCESS_KEY);
    // console.log(formData);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });

    // console.log('Web3Forms Response:', response.status, response.statusText);

    if (!response.ok) {
      // console.error('Web3Forms HTTP Error:', response.status);
      return {
        errors: [
          `Request failed with status ${response.status}: ${response.statusText}. Check your access key.`,
        ],
      };
    }

    const data = await response.json();

    if (data.success) {
      return { success: true, message: 'Message sent successfully!' };
    } else {
      // console.error('Web3Forms Error:', data.message);
      return { errors: [data.message || 'Failed to send message'] };
    }
  } catch (error) {
    // console.error('SendMessage Error:', error);
    return { errors: ['Failed to send message, please try again later.'] };
  }
}
