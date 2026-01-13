import { Input } from '@/components/ui/input/input';
import './contact-us.css';

export function ContactUsForm() {
  return (
    <form className='contact'>
      <Input label='Name' name='name' required />
      <Input label='Email' name='email' type='email' required />
      <Input label='Message' name='message' type='text' required />
      <Input
        label='Phone Number'
        name='phone'
        type='tel'
        // pattern='[0-9]{3}-[0-9]{3}-[0-9]{4}'
        // placeholder='1234-567-890'
        required
      />
      <Input label='Requirement' name='requirement' type='text' required />
      <Button />
    </form>
  );
}

function Button() {
  return (
    <button>
      <span className='shadow'></span>
      <span className='edge'></span>
      <div className='front'>
        <span>Send Message</span>
      </div>
    </button>
  );
}
